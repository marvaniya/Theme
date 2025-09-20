/************* responsive *******************/
$(".toggle_btn").click(function () {
    $(".sidebar").css("left", "0");
});
/************* end responsive *******************/

/************* Sidebar Accordion Toggle *******************/
function isHomePage() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const homePaths = new Set(["/", "/index", "/index.php", "/home", "/home.php"]);
  return homePaths.has(path.toLowerCase());
}

function resetSidebarState({ clearStorage = true } = {}) {
  document.querySelectorAll(".sidebar-expandable").forEach((panel) => {
    panel.classList.remove("active");
  });
  document.querySelectorAll(".expandable-content a").forEach((link) => {
    link.classList.remove("active");
  });
  if (clearStorage) {
    localStorage.removeItem("activeSidebarLink");
    localStorage.removeItem("expandedPanels");
  }
}

function saveExpandedPanels() {
  const expandedPanels = [];
  document.querySelectorAll(".sidebar-expandable.active").forEach((panel) => {
    const title = panel.querySelector(".expandable-toggle span")?.innerText.trim();
    if (title) expandedPanels.push(title);
  });
  localStorage.setItem("expandedPanels", JSON.stringify(expandedPanels));
}

function restoreState() {
  const activeText = localStorage.getItem("activeSidebarLink");
  if (activeText) {
    document.querySelectorAll(".expandable-content a").forEach((link) => {
      if (link.textContent.trim() === activeText) link.classList.add("active");
    });
  }
  const expandedPanels = JSON.parse(localStorage.getItem("expandedPanels") || "[]");
  if (Array.isArray(expandedPanels)) {
    document.querySelectorAll(".sidebar-expandable").forEach((panel) => {
      const span = panel.querySelector(".expandable-toggle span");
      if (span && expandedPanels.includes(span.innerText.trim())) {
        panel.classList.add("active");
      }
    });
  }
}
document.querySelectorAll(".expandable-toggle").forEach((toggle) => {
  toggle.addEventListener("click", function () {
    const parent = this.parentElement;
    parent.classList.toggle("active");
    saveExpandedPanels();
  });
});

const sidebarLinks = document.querySelectorAll(".expandable-content a");
sidebarLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.stopPropagation();
    sidebarLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
    localStorage.setItem("activeSidebarLink", this.textContent.trim());
  });
});

window.addEventListener("DOMContentLoaded", () => {
  if (isHomePage()) {
    resetSidebarState({ clearStorage: true });
  } else {
    restoreState();
  }
});
/************* Sidebar Accordion Toggle *******************/

/************* Custom Dropdown Menu Logic *******************/
$(document).on("click", ".open_custom_menu", function (e) {
    e.stopPropagation();

    $(".custom-menu").hide();
    $(".blog_item").removeClass("menu-open");
    $(".open_custom_menu").removeClass("visible").css("opacity", "0");
    $(".blog_date").show();

    const $blogItem = $(this).closest(".blog_item");
    $blogItem.addClass("menu-open");
    $blogItem.find(".custom-menu").show();
    $blogItem.find(".blog_date").hide();
    $(this).addClass("visible").css("opacity", "1");
});

$(document).on("click", function (e) {
    if (!$(e.target).closest(".blog_item").length) {
        $(".custom-menu").hide();
        $(".blog_item").removeClass("menu-open");
        $(".open_custom_menu").removeClass("visible").css("opacity", "0");
        $(".blog_date").show();
    }
});

$(document).on("click", ".custom-menu", function (e) {
    e.stopPropagation();
});

$(".blog_item").hover(
    function () {
        const $menuBtn = $(this).find(".open_custom_menu");
        if (!$(this).hasClass("menu-open")) {
            $(this).find(".blog_date").hide();
            $menuBtn.addClass("visible").css("opacity", "1");
        }
    },
    function () {
        const $menuBtn = $(this).find(".open_custom_menu");
        if (!$(this).hasClass("menu-open")) {
            $(this).find(".blog_date").show();
            $menuBtn.removeClass("visible").css("opacity", "0");
        }
    }
);
/************* end_Custom Dropdown Menu Logic *******************/

window.addEventListener("DOMContentLoaded", function () {
    const chatSection = document.querySelector(".chat_section");
    chatSection.scrollTop = chatSection.scrollHeight;
});

/************* Scope View More Less *******************/
$(document).ready(function () {
    $(".scope_of_work_list").each(function () {
        $(this).find(".finish-list li").slice(0, 5).addClass("visible");
    });

    $(".toggle-list").click(function () {
        var $currentScope = $(this).closest(".scope_of_work_list");
        var $currentListItems = $currentScope.find(".finish-list li");

        var isExpanded = $currentListItems.filter(".visible").length > 5;

        $(".scope_of_work_list").each(function () {
            var $listItems = $(this).find(".finish-list li");
            $listItems.slice(5).removeClass("visible");
            $(this).find(".toggle-list").text("View More");
        });

        if (!isExpanded) {
            $currentListItems.addClass("visible");
            $(this).text("View Less");
        }
    });
});
/************* end Scope View More Less *******************/

/************* custome Accordion *******************/
$(document).ready(function () {
    $(".custom-accordion-header").click(function (event) {
        var $item = $(this).closest(".custom-accordion-item");
        var $arrow = $(this).find(".custom-arrow");
        var currentScroll = $(window).scrollTop();
        if ($item.hasClass("custom-expanded")) {
            $item.removeClass("custom-expanded");
            $arrow.removeClass("custom-arrow-up").addClass("custom-arrow-down");
        } else {
            $(".custom-accordion-item").removeClass("custom-expanded");
            $(".custom-arrow").removeClass("custom-arrow-up").addClass("custom-arrow-down");
            $item.addClass("custom-expanded");
            $arrow.removeClass("custom-arrow-down").addClass("custom-arrow-up");
        }
        $(window).scrollTop(currentScroll);
    });
});
/************* end custome Accordion *******************/

$(document).ready(function () {
    if (window.location.pathname === "/" || window.location.pathname === "/index.php") {
        $(".back_to_page, .div_name, .header_left, .add-files-btn").hide();
    } else {
        $(".back_to_page, .div_name, .header_left, .add-files-btn").show();
    }
});