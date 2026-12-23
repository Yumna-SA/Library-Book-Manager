
function checkItem(body, forUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Send a valid JSON body";
  }

  const fields = ["title", "author", "genre"];

  for (const field of fields) {
    if (!forUpdate || body[field] !== undefined) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return field + " is required";
      }
    }
  }

  if (body.published_year !== undefined &&
      (!Number.isInteger(body.published_year) || body.published_year < 0)) {
    return "published_year must be a valid positive integer";
  }

  if (body.is_available !== undefined &&
      typeof body.is_available !== "boolean") {
    return "is_available must be true or false";
  }

  return null;
}

module.exports = { checkItem };
