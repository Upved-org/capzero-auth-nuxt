<script setup>
const { data: customer, error } = await useFetch("/api/me", {
  cache: "no-store",
});
if (error.value && error.value.statusCode !== 401) {
  throw createError({
    statusCode: error.value.statusCode || 503,
    statusMessage: "The protected API is unavailable",
  });
}
if (error.value || !customer.value) {
  const event = useRequestEvent();
  if (event) setResponseStatus(event, 401, "Access denied");
}
</script>
<template>
  <main v-if="error || !customer">
    <h1>Access denied</h1>
    <form action="/refresh" method="post">
      <button>Refresh session</button>
    </form>
    <form action="/login" method="post"><button>Sign in again</button></form>
  </main>
  <main v-else>
    <h1>Your account</h1>
    <p>
      Signed in as <code>{{ customer.subject }}</code>
    </p>
    <a href="/api/me">Call the protected API</a>
    <form method="post" action="/refresh">
      <button>Refresh session</button>
    </form>
    <form method="post" action="/logout"><button>Sign out</button></form>
  </main>
</template>
