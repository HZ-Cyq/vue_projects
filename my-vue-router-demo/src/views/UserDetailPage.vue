<template>
    <div>
      <h2>用户详情</h2>
      <p>当前用户 ID: {{ $route.params.id }}</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'UserDetailPage'
  }
  </script>
  