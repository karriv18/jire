<template>
    <div class="container">
        <nav class="d-flex flex-col justify-content-between align-items-center navbar navbar-expand-lg navbar-light bg-light w-100">
            <form class="d-flex flex-row justify-content-center align-items-center form-inline ">
                <input class="form-control" type="search" placeholder="Search" />
                <button class="btn btn-outline-transparent" type="submit"><box-icon name='search' ></box-icon></button>
            </form>
            <ul class="d-flex flex-col justify-content-center align-items-center list-unstyled gap-3 h-100">
                <li class="d-flex justify-content-center align-items-center">
                    <box-icon name="envelope"></box-icon>
                </li>
                <li class="d-flex justify-content-center align-items-center">
                    <box-icon name="bell" type="solid"></box-icon>
                </li>
                <li class="d-flex justify-content-center align-items-center border border-dark rounded-circle solid">
                    <box-icon name="user"></box-icon>
                </li>
            </ul>
        </nav>
    </div>
</template>
<script setup>
</script>