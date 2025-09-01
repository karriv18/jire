<template>
  <aside
    class="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark"
    style="width: 200px; min-height: 100vh;"
  >
    <a href="/" class="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
      <span class="fs-4">Task Manager</span>
    </a>
    <hr />
    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item">
        <a href="#" class="d-flex nav-link text-white" aria-current="page">
          <i class="bi bi-house-door-fill me-2"></i> Home
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <i class="bi bi-list-task me-2"></i> Teams
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <i class="bi bi-clock-history me-2"></i> Sprint 
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <i class="bi bi-check2-circle me-2"></i> Kanban
        </a>
      </li>
    </ul>
    <hr />
    <div class="dropdown">
      <a
        href="#"
        class="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
        id="dropdownUser1"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <img
          src="https://via.placeholder.com/32"
          alt=""
          width="32"
          height="32"
          class="rounded-circle me-2"
        />
        <strong>User</strong>
      </a>
      <ul class="dropdown-menu dropdown-menu-dark text-small shadow" aria-labelledby="dropdownUser1">
        <li><a class="dropdown-item" href="#">Settings</a></li>
        <li><a class="dropdown-item" href="#">Profile</a></li>
        <li><hr class="dropdown-divider" /></li>
        <li><a class="dropdown-item" href="#">Sign out</a></li>
      </ul>
    </div>
  </aside>
</template>

<script setup>
// no logic yet — static sidebar
</script>
