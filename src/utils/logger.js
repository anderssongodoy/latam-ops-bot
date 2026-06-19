function info(message, meta = null) {
  if (meta) {
    console.log(message, meta);
    return;
  }

  console.log(message);
}

function warn(message, meta = null) {
  if (meta) {
    console.warn(message, meta);
    return;
  }

  console.warn(message);
}

function error(message, meta = null) {
  if (meta) {
    console.error(message, meta);
    return;
  }

  console.error(message);
}

module.exports = {
  info,
  warn,
  error
};
