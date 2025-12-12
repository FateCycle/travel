<script setup>
</script>




<template>
  <div class="header">
    <div class="header-left">
      <span class="iconfont arrow-left">&#xe7ee;</span>
    </div>
    <div class="header-middle">
      <span class="iconfont icon-search">&#xe8ef;</span>
      <div>游玩/景点/主题</div>
    </div>
    <div class="header-right">
      城市
      <span class="iconfont icon-caret-down">&#xe8ec;</span>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .header
    display flex
    height: .86rem
    line-height: .86rem
    background-color $bgColor
    .header-left
      height: .64rem
      width: .64rem
      float: left
      .arrow-left
        margin-left .1rem
        text-align center
        font-size .5rem
        color: white
    .header-middle
      display: flex;
      align-items: center; /* 垂直居中 */
      flex:1
      margin-left .11rem
      margin-top .12rem
      height .64rem
      padding-left .2rem
      line-height .64rem
      border-radius .1rem
      background-color  white
      color #ccc
      .icon-search
        font-size .4rem
        margin-right .1rem
    .header-right
      height: .64rem
      width: 1.2rem
      float: right
      text-align center
      .icon-caret-down
        margin -0.05rem
        font-size .3rem
</style>
