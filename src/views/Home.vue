<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/logo.png">
    <Test msg="Welcome to Your Vue.js + TypeScript App"/>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import Test from '@/components/Test.vue'; // @ is an alias to /src

@Options({
  components: {
    Test,
  },
})
export default class Home extends Vue {}
</script>
