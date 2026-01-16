import { contactInfo, pgpPublicKey } from '../data/content';

const Contact = () => {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      alert('邮箱已复制');
    } catch (error) {
      console.error('Copy failed', error);
    }
  };

  return (
    <section id="contact" data-section className="section">
      <div className="section__header">
        <p className="eyebrow">Contact</p>
        <h2>联系 MG193_7</h2>
        <p className="section__lede">纯前端表单，使用 mailto 与 PGP 公钥，欢迎合规合作。</p>
      </div>
      <div className="grid grid--2 contact">
        <div className="card contact__card">
          <form
            className="contact__form"
            action={`mailto:${contactInfo.email}`}
            method="post"
            encType="text/plain"
          >
            <label>
              主题
              <input name="subject" type="text" placeholder="合作 / 采访 / 研究交流" required />
            </label>
            <label>
              信息
              <textarea
                name="body"
                placeholder="简要描述需求与时间，提交将通过默认邮件客户端发送。"
                required
                rows={4}
              />
            </label>
            <div className="contact__buttons">
              <button type="submit" className="btn btn-primary">
                使用邮件客户端
              </button>
              <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                复制邮箱
              </button>
            </div>
          </form>
          <div className="contact__social">
            <a href={contactInfo.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={contactInfo.x} target="_blank" rel="noreferrer">
              X / Twitter
            </a>
            <a href={contactInfo.blog} target="_blank" rel="noreferrer">
              Blog
            </a>
          </div>
        </div>
        <div className="card contact__card">
          <h3>PGP 公钥（示例）</h3>
          <p className="muted">建议加密敏感内容，避免在邮件正文透露机密信息。</p>
          <textarea
            className="pgp"
            value={pgpPublicKey}
            readOnly
            aria-label="PGP public key for MG193_7"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
