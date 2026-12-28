// Hero-slide-diff.jsx
import agentAfterImage from "../assets/images/agent-after.png";

// 3장: agent.md에서 바꾼 두 줄
export default function HeroSlideDiff() {
  return (
    <>
      <div className="hero-slider__lead">
        <h2 className="hero-slider__lead-title">
          잘 키운 agent.md 하나, <br />열 에이전트 안 부럽습니다
        </h2>
        <p className="hero-slider__lead-text">
          둘은 <b>똑같은 AI</b>예요. 다른 건 <b>agent.md</b>뿐입니다. <br />
          누구인지, 어떻게 말할지, 뭘 하고 뭘 하지 말지를 적어 두는 AI
          설명서예요.
        </p>
        <p className="hero-slider__lead-text">
          캐릭터를 골라 한 줄씩 읽다 보면, 고치는 법까지 알게 돼요.
        </p>
      </div>

      <div className="hero-slider__diff">
        <p className="hero-slider__diff-file">agent.md</p>
        <div className="hero-slider__diff-body">
          <p className="hero-slider__diff-title">말투</p>
          <del className="hero-slider__diff-line hero-slider__diff-line--removed">
            성격: 어쩔티비인
          </del>
          <del className="hero-slider__diff-line hero-slider__diff-line--removed">
            사용자 호칭: "엄마"
          </del>
          <ins className="hero-slider__diff-line hero-slider__diff-line--added">
            성격: 든든한
          </ins>
          <ins className="hero-slider__diff-line hero-slider__diff-line--added">
            사용자 호칭: "대장"
          </ins>
          <p className="hero-slider__diff-note">이 두 줄만 바꿨어요</p>
        </div>
      </div>

      <img
        className="hero-slider__diff-image pixel-image"
        src={agentAfterImage}
        alt=""
        width="110"
        height="116"
      />
    </>
  );
}
