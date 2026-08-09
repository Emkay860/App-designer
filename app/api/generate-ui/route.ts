import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize the Google Gen AI SDK
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Define types to match frontend definitions
interface ComponentNode {
  id: string;
  type: string;
  name: string;
  parentId?: string;
  styles: Record<string, any>;
  props: Record<string, any>;
  actions?: Record<string, any>;
  children?: string[];
}

export async function POST(req: NextRequest) {
  try {
    const { prompt, action, currentComponents, selectedComponentId, selectedComponentType, model } = await req.json();

    const selectedModel = model || "gemini-3.5-flash";

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    if (action === "edit_component") {
      if (!selectedComponentId || !selectedComponentType) {
        return NextResponse.json({ error: "Selected component and type are required for editing" }, { status: 400 });
      }

      // Prompt to edit a single component's styling or properties
      const editPrompt = `You are an expert mobile UI designer specialising in React Native and Expo.
The user wants to edit a single component of type "${selectedComponentType}" (ID: "${selectedComponentId}") inside their visual mobile designer.
User prompt/request: "${prompt}"

Your goal is to output the UPDATED styles and props for this component as JSON.
Only modify the styles and props that the user's prompt directly refers to, or that make sense to modify to achieve the desired look. Preserve a cohesive, high-quality, modern, and accessible styling aesthetic (clean off-whites, dark greys, rich slate, vibrant sapphire accents, ample spacing, balanced padding).

Output ONLY a JSON object with this exact structure:
{
  "styles": {
    // any style modifications (using standard React Native Style properties)
    // Examples: flexDirection, justifyContent, alignItems, width, height, paddingTop, paddingBottom, paddingLeft, paddingRight, marginTop, marginBottom, marginLeft, marginRight, backgroundColor, borderRadius, borderWidth, borderColor, fontSize, color, fontWeight, textAlign, gap, opacity
  },
  "props": {
    // any prop modifications
    // Examples: text, placeholder, imageUrl, iconName, iconSize, iconColor, secureTextEntry
  }
}`;

      const response = await ai.models.generateContent({
        model: selectedModel,
        contents: editPrompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("No response received from Gemini.");
      }

      const parsedResult = JSON.parse(resultText);
      return NextResponse.json({ success: true, data: parsedResult });

    } else {
      // Default: generate_screen
      // Generate a complete mobile screen layout as a flat record of components with nested parent/child relationships
      const screenPrompt = `You are a world-class mobile app visual UI/UX designer. Create a highly polished, functional, modern, and visually stunning React Native mobile screen layout based on this prompt: "${prompt}".

Use standard mobile components: "View", "ScrollView", "SafeAreaView", "Card", "Text", "Heading", "Button", "TextInput", "Switch", "Checkbox", "Image", "Icon", "Header", "TabBar", "ListItem", "FAB", "Chart".

Requirements:
1. Establish parent-child nesting. Start with a "root" component (usually a "SafeAreaView" or "View") of ID "root" which spans full height/width.
2. Nest children components inside parents by setting "parentId" on the child, and appending the child ID to the parent's "children" array.
3. Every component MUST have a unique string ID (e.g., "root", "header", "scroll_container", "email_input", "login_btn", etc.).
4. Use standard React Native styling properties in the "styles" object:
   - Layout: flexDirection ("row" | "column"), justifyContent, alignItems, flexWrap, width, height, gap
   - Spacing: paddingTop, paddingBottom, paddingLeft, paddingRight, marginTop, marginBottom, marginLeft, marginRight
   - Borders: borderRadius, borderWidth, borderColor
   - Appearance: backgroundColor, opacity
   - Typography: fontSize, color, fontWeight ("normal" | "500" | "bold" | "900"), textAlign ("left" | "center" | "right")
5. Choose high-quality color palettes: Soft neutral backgrounds (e.g., "#F9FAFB", "#F3F4F6"), dark charcoal texts (e.g., "#111827", "#1F2937"), beautiful slate or sapphire primary brand accents (e.g., "#3B82F6", "#1E293B", "#10B981").
6. Component specific rules:
   - "Chart": Used when rendering data visualisations, statistics, bar charts, or progress over time. Props MUST include:
     * "chartTitle" (string, e.g. "Monthly Revenue")
     * "chartSubtitle" (string, e.g. "Year over Year Comparison")
     * "chartData" (array of objects like [{ "label": "Jan", "value": 75 }, { "label": "Feb", "value": 45 }, { "label": "Mar", "value": 90 }]) where values are numbers between 10 and 100.
   - "Checkbox": Standard toggle option with label. Props include "text", "valueBinding", "onValueChangeStateBinding".
   - "FAB": Floating action button, usually nested in "root" as an absolute positioned element. Props include "iconName" (e.g., "Plus", "Edit").
7. Define useful interactive states (such as input forms with variables: "email", "password", "searchQuery", "isAgreed", "counter") and declare them in the "states" array.
8. Set button actions if relevant (e.g., pressing a login button can trigger alert showing "Login clicked!").

Output ONLY a JSON object of this exact structure:
{
  "states": [
    { "name": "stateVariableName", "type": "string" | "boolean" | "number", "defaultValue": any }
  ],
  "components": {
    "root": {
      "id": "root",
      "type": "SafeAreaView",
      "name": "ScreenRoot",
      "styles": { "flex": 1, "backgroundColor": "#F9FAFB" },
      "props": {},
      "children": ["header", "content_scroll"]
    },
    "header": {
      "id": "header",
      "type": "Header",
      "name": "ScreenHeader",
      "parentId": "root",
      "styles": { "flexDirection": "row", "justifyContent": "space-between", "alignItems": "center", "paddingTop": 12, "paddingBottom": 12, "paddingLeft": 16, "paddingRight": 16, "backgroundColor": "#FFFFFF" },
      "props": { "text": "App Title" }
    },
    ...
  }
}`;

      const response = await ai.models.generateContent({
        model: selectedModel,
        contents: screenPrompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("No response received from Gemini.");
      }

      const parsedResult = JSON.parse(resultText);
      return NextResponse.json({ success: true, data: parsedResult });
    }

  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return NextResponse.json({
      error: "Failed to generate layout",
      details: error.message || String(error)
    }, { status: 500 });
  }
}
