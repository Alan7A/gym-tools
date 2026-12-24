<script lang="ts">
  import '../app.css';
  import Nav from '$lib/components/nav.svelte';
  import { ModeWatcher } from 'mode-watcher';
  import Header from '$lib/components/header.svelte';
  import { onMount } from 'svelte';

  let { children } = $props();

  onMount(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.error);
    }
  });
</script>

<svelte:head>
  <link rel="manifest" href="/manifest.webmanifest" />
  <meta name="theme-color" content="#0f0f1a" />
</svelte:head>

<main class="container mx-auto flex min-h-screen max-w-sm flex-col gap-4 pt-6 pb-4">
  <Header />
  <Nav />
  <ModeWatcher defaultMode="dark" />
  {@render children()}
</main>
