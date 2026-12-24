const siteRoot = new URL('../', document.currentScript.src);
const siteAsset = (path) => new URL(path, siteRoot).href;

class ReusableHeader  extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <div class="navbar">
            <div class="nav-title-section">
                <a class="nav-title-link" href="${siteAsset('index.html')}">
                    <span class="nav-title">About Me</span>
                </a>

                <span class="nav-spacer">//</span>

                <a class="nav-title-link" href="${siteAsset('index.html')}">
                    <span class="nav-title">Game Dev</span>
                </a>

                <span class="nav-spacer">//</span>

                <a class="nav-title-link" href="${siteAsset('index.html')}">
                    <span class="nav-title">Software</span>
                </a>

                <span class="nav-spacer">//</span>

                <a class="nav-title-link" href="${siteAsset('index.html')}">
                    <span class="nav-title">3D Art</span>
                </a>
                
                <span class="nav-spacer">//</span>

                <a class="nav-title-link" target="_blank" href="https://rezbizzy.wixsite.com/blog/blog/categories/postmortems">
                    <span class="nav-title">Blog</span>
                </a>
                </div>

            <div class="nav-title-section">
                <span class="nav-title">Julian Kroeger-Miller</span>
                <span class="nav-spacer">//</span>
                <a class="button" href="mailto:rezbizzy@gmail.com">
                <span class="button-text">Contact Me</span>
                </a>
            </div>

        </div>
    `;
  }
}

class ReusableFooter  extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <div id="footer">

            <a class="icon-link" target="_blank" href="https://www.linkedin.com/in/julian-kroeger-miller-4a8867346/">
                <image src="${siteAsset('assets/icons/linkedin.svg')}" class="footer-icon"/>
            </a>

            <a class="icon-link" target="_blank" href="https://github.com/RezDead">
                <image src="${siteAsset('assets/icons/github.svg')}" class="footer-icon"/>
            </a>

            <a class="icon-link" href="mailto:rezbizzy@gmail.com">
                <image src="${siteAsset('assets/icons/mail.svg')}" class="footer-icon"/>
            </a>
        </div>
    `;
  }
}

// Register the custom HTML tag (must contain a hyphen)
customElements.define('reusable-footer', ReusableFooter);
customElements.define('reusable-header', ReusableHeader);