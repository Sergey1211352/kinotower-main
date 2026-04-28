<template>
  <div class="d-flex flex-column min-vh-100">
    <nav class="navbar navbar-expand-lg bg-info-subtle">
      <div class="container-fluid">
        <nuxt-link class="navbar-brand" to="/">KinoTower</nuxt-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item"><a class="nav-link" href="#">Sign In</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Sign Up</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="container flex-grow-1">
      <slot />
    </main>

    <footer class="py-3 my-4 border-top">
      <p class="text-center text-body-secondary">© 2026 KinoTower, Inc</p>
    </footer>
  </div>
</template>