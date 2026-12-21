// Server-Sent Events (SSE) hub for real-time public feed updates.
// Each connected browser gets a stream at GET /api/events and receives
// post:created / post:updated events whenever the shared feed changes.

const clients = new Set();

function sendEvent(client, event, data) {
  try {
    client.res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  } catch (error) {
    clients.delete(client);
    clearInterval(client.heartbeat);
  }
}

function addClient(req, res, userId = null) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  const client = { res, userId, heartbeat: null };
  clients.add(client);

  // Initial comment so the connection opens immediately; retry hint for reconnects.
  res.write('retry: 3000\n\n: connected\n\n');

  // Keep the connection alive through proxies/timeouts.
  client.heartbeat = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch (error) {
      clients.delete(client);
      clearInterval(client.heartbeat);
    }
  }, 25000);

  const cleanup = () => {
    clients.delete(client);
    clearInterval(client.heartbeat);
  };

  req.on('close', cleanup);
  res.on('close', cleanup);
  res.on('error', cleanup);
}

// Serialize the post per connected user so likedByMe is accurate for everyone.
function broadcastPost(event, post) {
  for (const client of clients) {
    sendEvent(client, event, { post: post.toFeedJSON(client.userId) });
  }
}

function clientCount() {
  return clients.size;
}

module.exports = { addClient, broadcastPost, clientCount };
