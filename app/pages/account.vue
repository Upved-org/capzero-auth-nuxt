<script setup>
const { data: customer, error } = await useFetch("/api/me", {
  cache: "no-store",
});
if (error.value || !customer.value)
  throw createError({ statusCode: 401, statusMessage: "Access denied" });
</script>
<template>
  <main>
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
