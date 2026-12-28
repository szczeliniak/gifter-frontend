<script setup lang="ts">
import type { ReservationFilter } from "../lib/gifter";
import { useI18n } from "../i18n";
import AppButton from "./AppButton.vue";

const selected = defineModel<ReservationFilter>({ required: true });
const { t } = useI18n();

const filters = [
  { value: "ALL", label: "reservations.filter.all" },
  { value: "ACTIVE", label: "reservations.status.ACTIVE" },
  { value: "EXPIRED", label: "reservations.status.EXPIRED" },
  { value: "CANCELLED", label: "reservations.status.CANCELLED" },
] as const;
</script>

<template>
  <div class="mb-[19px] flex flex-wrap justify-end gap-2">
    <AppButton
      v-for="filter in filters"
      :key="filter.value"
      :variant="selected === filter.value ? 'primary' : 'secondary'"
      size="small"
      :aria-pressed="selected === filter.value"
      @click="selected = filter.value"
    >
      {{ t(filter.label) }}
    </AppButton>
  </div>
</template>
