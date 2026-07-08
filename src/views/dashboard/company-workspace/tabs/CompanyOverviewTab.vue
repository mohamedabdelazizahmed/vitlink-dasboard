<template>
  <div class="pa-6">
    <v-row>
      <v-col cols="12" md="6">
        <v-card variant="outlined" rounded="lg" class="h-100 pa-5">
          <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center">
            <v-icon size="small" class="mr-2 text-primary">mdi-office-building</v-icon>
            Company Details
          </h3>
          
          <v-list density="compact" class="bg-transparent pa-0">
            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-identifier</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Legal Company Name</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.name || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-shape</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Company Type</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.type || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-account-tie</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Owner / Primary Contact</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.owner_name || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-email-outline</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Contact Email</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.contact_email || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>
            
            <v-list-item class="px-0">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-phone-outline</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Phone Number</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.phone || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card variant="outlined" rounded="lg" class="h-100 pa-5">
          <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center">
            <v-icon size="small" class="mr-2 text-primary">mdi-shield-check</v-icon>
            Registration & Status
          </h3>
          
          <v-list density="compact" class="bg-transparent pa-0">
            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-file-document-outline</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Registration Number</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.registration_number || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-map-marker-outline</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Primary Address</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.address || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-calendar-range</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Joined Date</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                {{ company?.joined_at || company?.created_at || 'N/A' }}
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item class="px-0 mb-2">
              <template v-slot:prepend>
                <v-icon size="small" color="grey-darken-1">mdi-check-decagram-outline</v-icon>
              </template>
              <v-list-item-title class="text-caption font-weight-bold text-medium-emphasis">Verification Status</v-list-item-title>
              <v-list-item-subtitle class="text-body-1 text-high-emphasis opacity-100 mt-1">
                <v-chip 
                  size="small" 
                  :color="company?.verification_status === 'Verified' ? 'success' : 'warning'" 
                  variant="flat"
                  class="font-weight-medium"
                >
                  {{ company?.verification_status || 'Pending KYC' }}
                </v-chip>
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
const props = defineProps({
  company: {
    type: Object,
    required: true
  }
});
</script>
