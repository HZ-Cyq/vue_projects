<template>
  <div id="app">
    <h1>Vue Router 示例</h1>
    <nav>
      <router-link to="/">首页</router-link> |
      <router-link to="/about">关于</router-link> |
      <router-link :to="'/user/' + 123">用户 123</router-link>
    </nav>
    <hr />
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'AppRoot'
}
</script>
