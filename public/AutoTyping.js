class AutoTyping {
  constructor(selector, words) {
    this.el = document.querySelector(selector);
    this.words = words;
  }

  async start() {
    while (true) {
      for (let word of this.words) {
        await this.type(word);
        await this.delay(1000);
        await this.erase();
      }
    }
  }

  type(word) {
    return new Promise((resolve) => {
      let i = 0;

      const timer = setInterval(() => {
        this.el.innerText += word[i];
        i++;

        if (i === word.length) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  }

  erase() {
    return new Promise((resolve) => {
      const timer = setInterval(() => {
        this.el.innerText = this.el.innerText.slice(0, -1);

        if (this.el.innerText.length === 0) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  }

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

window.onload = () => {
  const typing = new AutoTyping("#text", [
    "Developer",
    "Designer",
    "Author",
  ]);

  typing.start();
};