import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it } from "vitest";
import { defineComponent } from "vue";
import { createMemoryHistory, createRouter, RouterView } from "vue-router";
import { useDocumentMeta } from "./useDocumentMeta";

const Page = { render: () => null };
const Host = defineComponent({
  components: { RouterView },
  setup: () => useDocumentMeta(),
  template: "<RouterView />",
});

async function open(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: "/", component: Page },
      { path: "/history", component: Page, meta: { title: "nav.history" } },
      { path: "/welcome", component: Page, meta: { description: "landing.metaDescription" } },
    ],
  });
  await router.push(path);
  await router.isReady();
  mount(Host, { global: { plugins: [router] } });
}

function description() {
  return document.querySelector('meta[name="description"]')?.getAttribute("content");
}

describe("useDocumentMeta", () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="description" content="" />';
    document.title = "";
  });

  it("names the page and describes the app by default", async () => {
    await open("/history");

    expect(document.title).toBe("Gift history — Gifter");
    expect(description()).toContain("Plan meaningful gifts");
  });

  it("uses the title and the description the page has of its own", async () => {
    await open("/welcome");

    expect(document.title).toBe("Gifter — Thoughtful giving");
    expect(description()).toContain("without doubling up");
  });
});
