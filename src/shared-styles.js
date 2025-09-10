import { css } from 'https://esm.sh/lit@3.3.1';

export const syntaxHighlightingStyles = css`
  ::highlight(keyword) {
    color: #d73a49;
  }

  ::highlight(string) {
    color: #032f62;
  }

  ::highlight(comment) {
    color: #6a737d;
  }

  ::highlight(function) {
    color: #6f42c1;
  }

  ::highlight(punctuation) {
    color: #24292e;
  }
`;
