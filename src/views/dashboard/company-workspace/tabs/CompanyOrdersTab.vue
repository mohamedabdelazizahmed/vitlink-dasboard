<template>
  <div class="pa-4">
    <v-card variant="outlined" rounded="lg" class="overflow-hidden">
      <v-data-table-server
        v-model:options="options"
        :headers="headers"
        :items="orders"
        :items-length="totalItems"
        :loading="isLoading"
        @update:options="fetchOrders"
        hover
      >
        <template v-slot:item.order_number="{ item }">
          <span class="font-weight-medium text-primary">#{{ item.order_number }}</span>
        </template>
        
        <template v-slot:item.total="{ item }">
          <span class="font-weight-bold">${{ item.total.toFixed(2) }}</span>
        </template>

        <template v-slot:item.payment_status="{ item }">
          <v-chip :color="getPaymentColor(item.payment_status)" size="small" variant="tonal">
            {{ item.payment_status }}
          </v-chip>
        </template>
        
        <template v-slot:item.order_status="{ item }">
          <v-chip :color="getOrderColor(item.order_status)" size="small" variant="flat">
            {{ item.order_status }}
          </v-chip>
        </template>

        <template v-slot:item.actions="{ item }">
          <v-btn variant="text" size="small" color="primary" class="text-none">
            View Details
          </v-btn>
        </template>
      </v-data-table-server>
    </v-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  companyId: {
    type: [String, Number],
    required: true
  }
});

const orders = ref([]);
const totalItems = ref(0);
const isLoading = ref(false);
const options = ref({ page: 1, itemsPerPage: 10 });

const headers = [
  { title: 'Order Number', key: 'order_number', sortable: true },
  { title: 'Customer', key: 'customer_name', sortable: true },
  { title: 'Total', key: 'total', sortable: true },
  { title: 'Payment', key: 'payment_status', sortable: true },
  { title: 'Status', key: 'order_status', sortable: true },
  { title: 'Created At', key: 'created_at', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
];

const getPaymentColor = (status) => {
  return status === 'Paid' ? 'success' : status === 'Pending' ? 'warning' : 'error';
};

const getOrderColor = (status) => {
  const map = { Completed: 'success', Processing: 'primary', Shipped: 'info', Cancelled: 'error' };
  return map[status] || 'grey';
};

const fetchOrders = async () => {
  isLoading.value = true;
  setTimeout(() => {
    orders.value = [
      { id: 1, order_number: 'ORD-2025-001', customer_name: 'City Vet Clinic', total: 1250.00, payment_status: 'Paid', order_status: 'Completed', created_at: '2025-02-15' },
      { id: 2, order_number: 'ORD-2025-005', customer_name: 'Paws & Claws', total: 340.50, payment_status: 'Pending', order_status: 'Processing', created_at: '2025-02-18' },
      { id: 3, order_number: 'ORD-2025-012', customer_name: 'Animal Hospital 24/7', total: 5400.00, payment_status: 'Paid', order_status: 'Shipped', created_at: '2025-02-20' },
    ];
    totalItems.value = orders.value.length;
    isLoading.value = false;
  }, 600);
};

onMounted(() => {
  fetchOrders();
});
</script>
