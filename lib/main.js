exports.activate = () => {
  atom.grammars.addInjectionPoint("source.astro", {
    type: "frontmatter",

    language() {
      return 'typescript'
    },
    content(node) {
      return node.child(1);
    }
  });

  atom.grammars.addInjectionPoint("source.astro", {
    type: "attribute_interpolation",

    language() {
      return 'typescript'
    },
    content(node) {
      return node.child(1);
    }
  });

  atom.grammars.addInjectionPoint('source.astro', {
    type: 'script_element',
    language() {
      return 'javascript';
    },
    content(node) {
      return node.child(1);
    }
  });

  atom.grammars.addInjectionPoint('source.astro', {
    type: 'style_element',
    language() {
      return 'css';
    },
    content(node) {
      return node.child(1);
    }
  });
};

exports.consumeHyperlinkInjection = (hyperlink) => {
  // TODO: Inject hyperlink grammar into plain text?
  hyperlink.addInjectionPoint('text.html.basic', {
    types: ['comment', 'attribute_value']
  });
};

exports.consumeTodoInjection = (todo) => {
  todo.addInjectionPoint('text.html.basic', { types: ['comment'] });
};
