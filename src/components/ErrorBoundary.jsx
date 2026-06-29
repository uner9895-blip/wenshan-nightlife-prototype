import React from "react";
import ErrorState from "./ErrorState";

// 全站错误边界：任一页面 render 抛错时显示兜底界面，而非卸载整树导致整页黑屏。
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // 开发态打印，便于定位；生产态静默兜底。
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error("[ErrorBoundary]", error, info);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorState
          title="页面出了点问题"
          hint="可以返回首页重试，其余功能不受影响。"
          actionLabel="返回首页"
          onAction={this.handleReset}
        />
      );
    }
    return this.props.children;
  }
}
