<template>
    <div class="container">
        <nav
            class="d-flex flex-col justify-content-between align-items-center navbar navbar-expand-lg navbar-light bg-light w-100">
            <ul class="d-flex flex-col justify-content-center align-items-center list-unstyled gap-3 h-100">
                <li class="d-flex ">
                    <form class="d-flex flex-row justify-content-center align-items-center form-inline ">
                        <input class="form-control" type="search" placeholder="Search" />
                        <button type="button" class="btn btn-outline-transparent">
                            <box-icon name='search'></box-icon>
                        </button>
                    </form>
                </li>
                <li class="d-flex justify-content-center align-items-center">
                    <button class="btn">
                        <box-icon name="bell" type="solid"></box-icon>
                    </button>
                </li>
            </ul>
        </nav>
    </div>
</template>
<script setup lang="ts">
</script>