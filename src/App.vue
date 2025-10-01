<template>
  <div id="app">
    <h1>Delta Vue App</h1>
    <div class="main-container">
      <DataTable :table-data="tableData" />
    </div>
  </div>
</template>

<script>
import DataTable from "./components/DataTable.vue";
import tableRows from "./data.js";

export default {
  name: "App",
  components: {
    DataTable,
  },
  data() {
    return {
      tableData: tableRows,
    };
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
.main-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
