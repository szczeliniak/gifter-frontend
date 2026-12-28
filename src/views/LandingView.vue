<script setup lang="ts">
import type { IconName } from "../lib/icons";
import type { Color } from "../lib/gifter";
import { useI18n } from "../i18n";
import AppCard from "../components/AppCard.vue";
import ItemIcon from "../components/ItemIcon.vue";
import AppButton from "../components/AppButton.vue";
import AppPill from "../components/AppPill.vue";
import AppIcon from "../components/AppIcon.vue";
import BrandLogo from "../components/BrandLogo.vue";
import GiftArt from "../components/GiftArt.vue";
import LanguageSwitcher from "../components/LanguageSwitcher.vue";

const { t } = useI18n();

function focusContent() {
  document.getElementById("content")?.focus();
}

const questions = [1, 2, 3, 4, 5, 6] as const;
const steps = [1, 2, 3, 4] as const;
const features: {
  key: "wishlist" | "friends" | "reservations" | "suggestions" | "history" | "privacy";
  icon: IconName;
  tone: Color;
}[] = [
  { key: "wishlist", icon: "wishlist", tone: "PEACH" },
  { key: "friends", icon: "friends", tone: "SAGE" },
  { key: "reservations", icon: "reservations", tone: "LAVENDER" },
  { key: "suggestions", icon: "sparkle", tone: "YELLOW" },
  { key: "history", icon: "history", tone: "BLUE" },
  { key: "privacy", icon: "secret", tone: "PINK" },
];
</script>

<template>
  <div class="min-h-screen bg-card">
    <a
      href="#content"
      class="sr-only rounded-md bg-card font-semibold text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2"
      @click.prevent="focusContent"
    >
      {{ t("common.skipToContent") }}
    </a>
    <header
      class="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-8 py-6 max-md:px-[22px] max-md:py-[18px]"
    >
      <BrandLogo :to="{ name: 'welcome' }" />
      <nav class="flex items-center gap-3" :aria-label="t('landing.nav')">
        <LanguageSwitcher class="max-md:hidden" />
        <AppButton :to="{ name: 'sign-in' }" variant="secondary">
          {{ t("account.signIn") }}
        </AppButton>
        <AppButton :to="{ name: 'register' }" class="max-md:hidden">
          {{ t("account.register") }}
        </AppButton>
      </nav>
    </header>
    <main id="content" tabindex="-1" class="outline-none">
      <section
        class="mx-auto flex max-w-[1120px] items-center justify-between gap-10 px-8 py-[70px] max-md:px-[22px] max-md:py-[40px]"
      >
        <div class="max-w-[560px]">
          <AppPill tone="hero">
            <AppIcon name="sparkle" />
            {{ t("landing.eyebrow") }}
          </AppPill>
          <h1
            class="mt-[18px] mb-4 font-heading text-[52px] leading-[1.2] font-[750] tracking-[-1.5px] max-md:text-[36px]"
          >
            {{ t("landing.titleLine1") }}
            <br />
            {{ t("landing.titleLine2") }}
          </h1>
          <p class="mb-7 text-md leading-[1.8] text-muted-foreground">
            {{ t("landing.description") }}
          </p>
          <div class="flex flex-wrap gap-3">
            <AppButton :to="{ name: 'register' }">{{ t("landing.primaryAction") }}</AppButton>
            <AppButton :to="{ name: 'sign-in' }" variant="secondary">
              {{ t("register.haveAccount") }}
            </AppButton>
          </div>
        </div>
        <GiftArt class="w-[340px] max-lg:w-[260px] max-md:hidden" />
      </section>
      <section
        id="how-it-works"
        class="mx-auto max-w-[1120px] px-8 py-[50px] max-md:px-[22px] max-md:py-[30px]"
        aria-labelledby="how-it-works-title"
      >
        <h2 id="how-it-works-title" class="font-heading text-[34px] font-[750] max-md:text-[26px]">
          {{ t("landing.howTitle") }}
        </h2>
        <p class="mt-2 mb-8 text-muted-foreground">{{ t("landing.howDescription") }}</p>
        <ol class="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
          <li v-for="number in steps" :key="number">
            <AppCard class="h-full p-[25px] shadow-card">
              <span class="text-xs font-semibold text-primary">
                {{ t("landing.step", { number }) }}
              </span>
              <h3 class="mt-2 mb-[9px] text-[16px]">{{ t(`landing.step${number}Title`) }}</h3>
              <p class="text-sm">{{ t(`landing.step${number}Description`) }}</p>
            </AppCard>
          </li>
        </ol>
      </section>
      <section
        id="features"
        class="mx-auto max-w-[1120px] px-8 py-[50px] max-md:px-[22px] max-md:py-[30px]"
        aria-labelledby="features-title"
      >
        <h2 id="features-title" class="font-heading text-[34px] font-[750] max-md:text-[26px]">
          {{ t("landing.featuresTitle") }}
        </h2>
        <p class="mt-2 mb-8 text-muted-foreground">{{ t("landing.featuresDescription") }}</p>
        <ul class="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
          <li v-for="{ key, icon, tone } in features" :key="key">
            <AppCard class="h-full p-[25px] shadow-card">
              <ItemIcon class="mb-[18px] text-[26px]" :tone="tone">
                <AppIcon :name="icon" />
              </ItemIcon>
              <h3 class="mb-[9px] text-[16px]">{{ t(`landing.${key}Title`) }}</h3>
              <p class="text-sm">{{ t(`landing.${key}Description`) }}</p>
            </AppCard>
          </li>
        </ul>
      </section>
      <section
        id="faq"
        class="mx-auto max-w-[820px] px-8 py-[50px] max-md:px-[22px] max-md:py-[30px]"
        aria-labelledby="faq-title"
      >
        <h2 id="faq-title" class="font-heading text-[34px] font-[750] max-md:text-[26px]">
          {{ t("landing.faqTitle") }}
        </h2>
        <p class="mt-2 mb-8 text-muted-foreground">{{ t("landing.faqDescription") }}</p>
        <AppCard v-for="number in questions" :key="number" class="mb-3 px-[25px] py-[18px]">
          <details class="group">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-3 rounded-md font-semibold outline-offset-4 after:text-[20px] after:text-primary after:content-['+'] group-open:after:content-['−'] focus-visible:outline-2 focus-visible:outline-primary"
            >
              {{ t(`landing.faq${number}Question`) }}
            </summary>
            <p class="mt-3 text-sm">{{ t(`landing.faq${number}Answer`) }}</p>
          </details>
        </AppCard>
      </section>
      <section class="mx-auto max-w-[1120px] px-8 pt-[30px] pb-[70px] max-md:px-[22px]">
        <div
          class="rounded-[15px] border bg-hero px-9 py-[50px] text-center max-md:px-[22px] max-md:py-[35px]"
        >
          <h2 class="font-heading text-[34px] font-[750] max-md:text-[26px]">
            {{ t("landing.finalTitle") }}
          </h2>
          <p class="mx-auto mt-3 mb-6 max-w-[520px] text-muted-foreground">
            {{ t("landing.finalDescription") }}
          </p>
          <AppButton :to="{ name: 'register' }">{{ t("landing.primaryAction") }}</AppButton>
        </div>
      </section>
    </main>
    <footer
      class="mx-auto flex max-w-[1120px] items-center justify-between gap-4 border-t px-8 py-6 text-xs text-muted-foreground max-md:flex-col max-md:px-[22px]"
    >
      <span>{{ t("account.storyFooter") }}</span>
      <LanguageSwitcher class="md:hidden" />
    </footer>
  </div>
</template>
