/**
 * Rotating role and personal information (active box + outer faded neighbors).
 */

import { escapeHTML } from "./utils.js";

export function initIdentityRotation(roles, { onSelectSkill }) {
    const roleWheel = document.getElementById("roleWheel");
    const roleText = document.getElementById("roleText");
    const skillDetailBox = document.getElementById("skillDetailBox");

    if (!roleWheel || !roleText || !roles.length) return;

    let index = 0;
    let paused = false;

    const parent = roleWheel.parentElement;
    let wrapper = parent?.querySelector(".rotator-wrapper");
    if (!wrapper && parent) {
        wrapper = document.createElement("div");
        wrapper.className = "rotator-wrapper";
        parent.insertBefore(wrapper, roleWheel);
        wrapper.appendChild(roleWheel);
    }

    const makeBand = (className, offsets) => {
        const band = document.createElement("div");
        band.className = className;
        band.setAttribute("aria-hidden", "true");

        offsets.forEach((offset) => {
            const ghost = document.createElement("button");
            ghost.type = "button";
            ghost.className = "rotator-ghost";
            ghost.dataset.offset = String(offset);
            ghost.tabIndex = -1;
            ghost.addEventListener("click", (e) => {
                e.stopPropagation();
                render(index + offset);
            });
            band.appendChild(ghost);
        });

        return band;
    };

    // Order top-to-bottom visually: -2 above -1, and +1 above +2
    const aboveBand = wrapper?.querySelector(".rotator-band--above") || makeBand("rotator-band rotator-band--above", [-2, -1]);
    const belowBand = wrapper?.querySelector(".rotator-band--below") || makeBand("rotator-band rotator-band--below", [1, 2]);

    if (wrapper && !aboveBand.parentElement) wrapper.insertBefore(aboveBand, roleWheel);
    if (wrapper && !belowBand.parentElement) wrapper.appendChild(belowBand);

    const ghosts = Array.from(wrapper?.querySelectorAll(".rotator-ghost") || []);

    const render = (nextIndex) => {
        index = ((nextIndex % roles.length) + roles.length) % roles.length;
        roleText.textContent = `${roles[index].text}`;

        ghosts.forEach((ghost) => {
            const offset = Number(ghost.dataset.offset);
            const targetIdx = ((index + offset) % roles.length + roles.length) % roles.length;
            const show = roles.length > Math.abs(offset) * 2;
            ghost.textContent = show ? roles[targetIdx].text : "";
            ghost.style.visibility = show && roles[targetIdx].text ? "visible" : "hidden";
        });
    };

    render(0);

    if (roles.length > 1) {
        window.setInterval(() => {
            if (!paused) render(index + 1);
        }, 3200);       // Adjusting time to display here
    }

    const pauseTargets = [roleWheel, aboveBand, belowBand];
    pauseTargets.forEach((el) => {
        el.addEventListener("mouseenter", () => { paused = true; });
        el.addEventListener("mouseleave", () => { paused = false; });
    });

    roleWheel.addEventListener("focus", () => { paused = true; });
    roleWheel.addEventListener("blur", () => { paused = false; });

    const onWheel = (e) => {
        e.preventDefault();
        render(index + (e.deltaY > 0 ? 1 : -1));
    };

    roleWheel.addEventListener("wheel", onWheel, { passive: false });
    aboveBand.addEventListener("wheel", onWheel, { passive: false });
    belowBand.addEventListener("wheel", onWheel, { passive: false });

    roleWheel.addEventListener("click", () => {
        const role = roles[index];
        if (!role) return;

        if (role.targetType === "skill" && role.targetId && typeof onSelectSkill === "function") {
            onSelectSkill(role.targetId, true);
        } else {
            if (skillDetailBox) {
                skillDetailBox.innerHTML = `
                    <div class="detail-title">${escapeHTML(role.text)}</div>
                    <p>${escapeHTML(role.note)}</p>
                `;
            }
            document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        }
    });
}