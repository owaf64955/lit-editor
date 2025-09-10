import { LitElement, html, css } from 'https://esm.sh/lit@3.3.1';
import { syntaxHighlightingStyles } from './shared-styles.js';

export class LitEditor extends LitElement {
  static get styles() {
    return [
      syntaxHighlightingStyles,
      css`
        :host {
          display: block;
          border: 1px solid #ccc;
          font-family: 'Courier New', Courier, monospace;
          white-space: pre-wrap;
        }

        .editor {
          min-height: 200px;
          padding: 10px;
          outline: none;
          caret-color: #000;
        }
      `
    ];
  }

  static get properties() {
    return {
      _value: { state: true },
    };
  }

  constructor() {
    super();
    this._value = 'function hello() {\n  // This is a comment\n  console.log("Hello, World!");\n}';
  }

  _editor;

  connectedCallback() {
    super.connectedCallback();
    if (typeof CSS.highlights === 'undefined') {
      console.warn('CSS Custom Highlight API not supported in this browser.');
    }
  }

  firstUpdated() {
    this._editor = this.shadowRoot.querySelector('.editor');
    this._editor.textContent = this._value;
    this._updateHighlighting();
  }

  _onInput() {
    this._value = this._editor.textContent;
    this._updateHighlighting();
  }

  _updateHighlighting() {
    if (typeof CSS.highlights === 'undefined' || typeof Prism === 'undefined') {
      return;
    }

    const text = this._editor.textContent;
    const textNode = this._editor.firstChild;

    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) {
      if (CSS.highlights) {
        CSS.highlights.clear();
      }
      return;
    }

    const tokens = Prism.tokenize(text, Prism.languages.javascript);
    const typeMap = new Map();
    let currentOffset = 0;

    for (const token of tokens) {
      const tokenLength = token.length;
      if (typeof token !== 'string') {
        const tokenType = token.type;
        if (!typeMap.has(tokenType)) {
          typeMap.set(tokenType, []);
        }
        const range = new Range();
        range.setStart(textNode, currentOffset);
        range.setEnd(textNode, currentOffset + tokenLength);
        typeMap.get(tokenType).push(range);
      }
      currentOffset += tokenLength;
    }

    CSS.highlights.clear();
    for (const [type, ranges] of typeMap.entries()) {
      const highlight = new Highlight(...ranges);
      CSS.highlights.set(type, highlight);
    }
  }

  render() {
    return html`
      <div
        class="editor"
        contenteditable="true"
        spellcheck="false"
        @input=${this._onInput}
      ></div>
    `;
  }
}

customElements.define('lit-editor', LitEditor);
