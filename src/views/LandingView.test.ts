import { mount, RouterLinkStub } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import LandingView from "./LandingView.vue";

function targets(view: ReturnType<typeof mountView>) {
  return view.findAllComponents(RouterLinkStub).map((link) => link.props("to"));
}

function mountView() {
  return mount(LandingView, { global: { stubs: { RouterLink: RouterLinkStub } } });
}

describe("LandingView", () => {
  it("explains the idea under a single main heading", () => {
    const view = mountView();

    expect(view.findAll("h1")).toHaveLength(1);
    expect(view.get("h1").text()).toContain("The right gift.");
    expect(view.get("main").text()).toContain("keeps the surprise intact");
  });

  it("offers registration and sign-in without leaving the page", () => {
    const view = mountView();

    expect(targets(view)).toEqual(
      expect.arrayContaining([{ name: "register" }, { name: "sign-in" }]),
    );
    expect(view.get("header").text()).toContain("Sign in");
    expect(view.get("main").text()).toContain("Create a free account");
  });

  it("walks through the four steps in order", () => {
    const view = mountView();

    const steps = view.get("#how-it-works").findAll("li");
    expect(steps.map((step) => step.get("h3").text())).toEqual([
      "Write your wishlist",
      "Invite your friends",
      "Reserve a gift",
      "Hand it over",
    ]);
    expect(steps[0]?.text()).toContain("Step 1");
    expect(steps[3]?.text()).toContain("Step 4");
  });

  it("describes every feature, including what stays hidden", () => {
    const view = mountView();

    const features = view.get("#features").findAll("li");
    expect(features.map((feature) => feature.get("h3").text())).toEqual([
      "Wishlist",
      "Friends",
      "Reservations",
      "Hidden suggestions",
      "Gift history",
      "Your privacy",
    ]);
    expect(view.get("#features").text()).toContain("never sees suggestions");
  });

  it("answers who sees what", () => {
    const view = mountView();

    const answers = view.get("#faq").findAll("details");
    expect(answers).toHaveLength(6);
    expect(answers[0]?.get("summary").text()).toBe("Can I see that someone reserved my wish?");
    expect(answers[0]?.text()).toContain("Owners never see");
    expect(answers[2]?.text()).toContain("three more days");
  });

  it("ends with another invitation to register and a footer", () => {
    const view = mountView();

    const registrations = view
      .findAllComponents(RouterLinkStub)
      .filter((link) => (link.props("to") as { name: string }).name === "register");
    expect(registrations.length).toBeGreaterThanOrEqual(3);
    expect(view.get("footer").text()).toContain("Made for the people who make your world.");
  });

  it("offers a way past the header to the content", async () => {
    const view = mount(LandingView, {
      attachTo: document.body,
      global: { stubs: { RouterLink: RouterLinkStub } },
    });

    await view.get('a[href="#content"]').trigger("click");

    expect(document.activeElement).toBe(view.get("main#content").element);
    view.unmount();
  });

  it("lets a guest switch the language", () => {
    const view = mountView();

    expect(view.find("select").exists()).toBe(true);
  });
});
