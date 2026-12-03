import DefaultTheme from "vitepress/theme";
import CommentBox from "./components/CommentBox.vue";
import SubscribeBox from "./components/SubscribeBox.vue";
import ToolCard from "./components/ToolCard.vue";
import QQGroupBox from "./components/QQGroupBox.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: any }) {
    app.component("CommentBox", CommentBox);
    app.component("SubscribeBox", SubscribeBox);
    app.component("ToolCard", ToolCard);
    app.component("QQGroupBox", QQGroupBox);
  }
};
