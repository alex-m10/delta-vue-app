<template>
  <div class="data-table-container">
    <table class="data-table">
      <thead>
        <tr>
          <th v-for="header in headers" :key="header">{{ header }}</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(row, index) in tableData" :key="index">
          <tr
            @click="onRowClick(row)"
            :class="{ 'selected-row': selectedRow === row }"
          >
            <template v-for="(value, key) in row">
              <td
                v-if="key !== 'chartData' && key !== 'tuesdayPercentage'"
                :key="key"
                :class="getCellClass(row, key)"
              >
                <span v-if="key === 'tuesday'">
                  {{ value }}
                  <span
                    :class="getPercentageClass(row.tuesdayPercentage)"
                    class="percent"
                  >
                    {{ row.tuesdayPercentage }}%
                  </span>
                </span>
                <span v-else>{{ value }}</span>
              </td>
            </template>
          </tr>
          <tr v-if="selectedRow === row">
            <td :colspan="headers.length">
              <LineChart
                :chart-data="selectedRowChartData"
                :chart-title="selectedRowTitle"
              />
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script>
import LineChart from "./LineChart.vue";

export default {
  name: "DataTable",
  components: {
    LineChart,
  },
  props: {
    tableData: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      selectedRow: null,
    };
  },
  computed: {
    headers() {
      return [
        "Показатель",
        "Понедельник",
        "Вторник",
        "Среда",
        "Четверг",
        "Пятница",
      ];
    },
    selectedRowChartData() {
      if (!this.selectedRow) return null;
      return {
        labels: ["Пн", "Вт", "Ср", "Чт", "Пт"],
        datasets: [
          {
            label: this.selectedRow.name,
            data: this.selectedRow.chartData,
            borderColor: "#009879",
            backgroundColor: "rgba(0, 152, 121, 0.1)",
            tension: 0.4,
          },
        ],
      };
    },
    selectedRowTitle() {
      return this.selectedRow ? this.selectedRow.name : "";
    },
  },
  methods: {
    onRowClick(row) {
      this.selectedRow = this.selectedRow === row ? null : row;
    },
    getCellClass(row, key) {
      if (key === "name") return "bg-light-gray";
      if (key === "monday") return "bg-light-blue";
      if (key === "tuesday") {
        if (row.tuesdayPercentage > 0) return "bg-light-green";
        if (row.tuesdayPercentage < 0) return "bg-light-red";
        return "bg-light-gray";
      }
      return "";
    },
    getPercentageClass(percentage) {
      if (percentage > 0) return "text-green";
      if (percentage < 0) return "text-red";
      return "text-gray";
    },
  },
};
</script>

<style scoped>
.percent {
  width: 30px;
  display: inline-block;
}
.data-table-container {
  margin: 20px;
  width: 900px;
}
.data-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 2px;
  font-size: 0.9em;
  font-family: sans-serif;
}
.data-table thead tr {
  /* background-color: #f8f9fa; */
  color: #333;
}
.data-table tr th {
  text-align: center;
}
.data-table th,
.data-table td {
  padding: 12px 15px;
  text-align: right;
  background-color: #fff;
}
.data-table thead tr th,
.data-table th:first-child,
.data-table td.bg-light-gray {
  background-color: #ebebeb;
}
.data-table td:first-child {
  text-align: left;
}
.data-table th:nth-child(2),
.data-table td.bg-light-blue {
  background-color: #e7f3ff;
}
.data-table td.bg-light-green {
  background-color: #e6ffed;
}
.data-table td.bg-light-red {
  background-color: #ffe6e6;
}
.data-table tbody tr.selected-row td {
  background-color: #cce5ff !important;
}
.text-green {
  color: green;
  margin-left: 5px;
}
.text-red {
  color: red;
  margin-left: 5px;
}
.text-gray {
  color: gray;
  margin-left: 5px;
}
</style>
