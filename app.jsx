import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import ReactDOM from "react-dom/client";
const { useState, useEffect, useMemo, useCallback } = React;
const PawIcon = () => /* @__PURE__ */ jsxDEV("svg", { xmlns: "http://www.w3.org/2000/svg", className: "paw-icon", width: "24", height: "24", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { d: "M8.5,13.5c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S9.6,13.5,8.5,13.5z M15.5,13.5c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2\n    S16.6,13.5,15.5,13.5z M12,16c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S13.1,16,12,16z M18.5,9c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2\n    S19.6,9,18.5,9z M5.5,9c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S6.6,9,5.5,9z" }, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 9,
  columnNumber: 5
}) }, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 8,
  columnNumber: 3
});
function App() {
  const room = useMemo(() => new WebsimSocket(), []);
  const [catName, setCatName] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const cats = React.useSyncExternalStore(
    room.collection("cat").subscribe,
    () => room.collection("cat").getList().sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
  );
  const generateCat = useCallback(async () => {
    try {
      setIsGenerating(true);
      setError("");
      const detailedPrompt = `Generate a vivid, creative, and detailed description of an imaginary cat named "${catName}". 
      Additional details to include: ${additionalDetails || "None provided"}
      Be imaginative and specific about appearance, personality, and quirks.
      Make it 3-4 paragraphs long. Do not use bullet points.`;
      const descriptionCompletion = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "You are a creative cat description generator. Create vivid, unique, and detailed descriptions of imaginary cats."
          },
          {
            role: "user",
            content: detailedPrompt
          }
        ]
      });
      const catDescription = descriptionCompletion.content;
      const imagePrompt = `Create a photorealistic image of a cat based on this description: ${catDescription}
      Make it high quality, detailed, and photorealistic. The cat should be the main focus.`;
      const imageResult = await websim.imageGen({
        prompt: imagePrompt,
        aspect_ratio: "1:1"
      });
      await room.collection("cat").create({
        name: catName,
        description: catDescription,
        image_url: imageResult.url,
        details: additionalDetails
      });
      setCatName("");
      setAdditionalDetails("");
    } catch (err) {
      console.error(err);
      setError("Failed to generate cat. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, [catName, additionalDetails, room]);
  return /* @__PURE__ */ jsxDEV("div", { className: "app-container", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "header", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: [
        /* @__PURE__ */ jsxDEV(PawIcon, {}, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 89,
          columnNumber: 13
        }, this),
        " This Cat Does Not Exist"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 89,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { children: "Generate unique, fictional cats using AI" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 90,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 88,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "generator-form", children: [
      error && /* @__PURE__ */ jsxDEV("div", { className: "error-message", children: error }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 94,
        columnNumber: 19
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxDEV("label", { htmlFor: "cat-name", children: "Cat Name:" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 97,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            id: "cat-name",
            value: catName,
            onChange: (e) => setCatName(e.target.value),
            placeholder: "Mr. Whiskers, Fluffy, etc.",
            disabled: isGenerating
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 98,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 96,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxDEV("label", { htmlFor: "additional-details", children: "Additional Details (optional):" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 109,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "textarea",
          {
            id: "additional-details",
            value: additionalDetails,
            onChange: (e) => setAdditionalDetails(e.target.value),
            placeholder: "Maine coon breed, likes to chase shadows, has heterochromia, etc.",
            disabled: isGenerating
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 110,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 108,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          className: "generate-btn",
          onClick: generateCat,
          disabled: isGenerating || !catName.trim(),
          children: isGenerating ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV("span", { className: "loading-spinner" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 126,
              columnNumber: 15
            }, this),
            "Generating Cat..."
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 125,
            columnNumber: 13
          }, this) : "Generate Cat"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 119,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 93,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "gallery", children: cats.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "empty-gallery", children: [
      /* @__PURE__ */ jsxDEV("h3", { children: "No cats generated yet" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 136,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { children: "Be the first to create an imaginary cat!" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 137,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 135,
      columnNumber: 11
    }, this) : cats.map((cat) => /* @__PURE__ */ jsxDEV("div", { className: "gallery-card", children: [
      /* @__PURE__ */ jsxDEV("img", { src: cat.image_url, alt: cat.name, className: "gallery-img" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 142,
        columnNumber: 15
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "gallery-content", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "gallery-title", children: cat.name }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 144,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gallery-description", children: cat.description }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 145,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "gallery-meta", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "gallery-user", children: [
            /* @__PURE__ */ jsxDEV(
              "img",
              {
                src: `https://images.websim.ai/avatar/${cat.username}`,
                alt: cat.username,
                className: "user-avatar"
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 148,
                columnNumber: 21
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { children: cat.username }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 153,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 147,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "gallery-date", children: new Date(cat.created_at).toLocaleDateString() }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 155,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 146,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 143,
        columnNumber: 15
      }, this)
    ] }, cat.id, true, {
      fileName: "<stdin>",
      lineNumber: 141,
      columnNumber: 13
    }, this)) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 133,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 87,
    columnNumber: 5
  }, this);
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 169,
  columnNumber: 13
}));
