"use client";

import styled from "styled-components";
import { FormEvent } from "react";

const Card = styled.section`
  margin-top: 22px;
  border-radius: ${({ theme }) => theme.radius.xl};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadow};
  overflow: hidden;
  position: relative;

  &::before {
    /* brilho sutil na borda */
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: ${({ theme }) => theme.radius.xl};
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    padding: 1px;
    pointer-events: none;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Left = styled.div`
  position: relative;
  min-height: 340px;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
    radial-gradient(80% 60% at 50% 40%, rgba(255,255,255,.06), rgba(0,0,0,0)),
    linear-gradient(180deg, ${({ theme }) => theme.colors.bgOverlay}, ${({ theme }) => theme.colors.bgOverlay}),
    url("/background.jpg") center/cover no-repeat fixed;
  }
`;

const LeftInner = styled.div`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 22px;
  padding: 28px;
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 22px;
  opacity: 0.95;
`;

const Right = styled.div`
  padding: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(14px);
  border-left: 1px solid ${({ theme }) => theme.colors.border};
`;

const Panel = styled.div`
  width: 100%;

`;

const Title = styled.h2`
  font-size: clamp(28px, 4vw, 40px);
  margin: 0 0 24px;
  font-weight: 900;
`;

const Sub = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  max-width: 34ch;
`;

const Field = styled.div`
  position: relative;
  margin-bottom: 22px;

  input {
    width: 100%;
    background: transparent;
    color: #fff;
    border: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    padding: 14px 36px 14px 0;
    outline: none;
    font-size: 14px;
  }
  input:focus {
    border-bottom-color: rgba(255, 255, 255, 0.6);
  }

  .icon {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0.7;
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};

  label {
    display: flex;
    align-items: center;
    gap: 8px;
    user-select: none;
    cursor: pointer;
  }

  a {
    color: ${({ theme }) => theme.colors.muted};
    text-decoration: none;
  }
  a:hover {
    opacity: 0.95;
    text-decoration: underline;
  }
`;

const Button = styled.button`
  width: 100%;
  margin-top: 18px;
  padding: 14px 16px;
  border: 0;
  cursor: pointer;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-weight: 700;
  transition: opacity 0.2s ease;
  &:hover {
    opacity: 0.9;
  }
  &:active {
    opacity: 0.8;
  }
`;

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M12 13 2 6.76V18h20V6.76L12 13Zm0-2 10-6H2l10 6Z"
      />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M12 1a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2V6a5 5 0 0 0-5-5Zm-3 8V6a3 3 0 1 1 6 0v3H9Z"
      />
    </svg>
  );
}
function LogoIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
      <path fill="currentColor" d="M12 2 2 7l10 5 10-5-10-5Zm0 7L2 14l10 5 10-5-10-5Z" />
    </svg>
  );
}

export function LoginCard() {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <Card>
      <Grid>
        <Left>
          <LeftInner>
            <Brand>
              <LogoIcon />
              SpaceMark
            </Brand>

            <div>
              <h1 style={{ fontSize: "clamp(36px,5vw,56px)", margin: 0, fontWeight: 900 }}>
                Bem vindo!
              </h1>
              <div style={{ opacity: 0.95, fontSize: "20px" }}>To Our New Website.</div>
            </div>

            <Sub>
              Noticias
            </Sub>

            <div style={{ display: "flex", gap: 12 }}>
              {["M17 3H7v18h10V3Z","M12 2a10 10 0 1 0 0 20","M22.46 6c-.77.35-1.6.58-2.46.69"].map(
                (d, i) => (
                  <div
                    key={i}
                    style={{
                      background: "rgba(255,255,255,.08)",
                      border: "1px solid rgba(255,255,255,.12)",
                      borderRadius: 999,
                      padding: 8,
                      backdropFilter: "blur(10px)",
                    }}
                    aria-hidden
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      <path fill="currentColor" d={d} />
                    </svg>
                  </div>
                )
              )}
            </div>
          </LeftInner>
        </Left>

        <Right>
          <Panel>
            <Title>Entrar</Title>

            <form onSubmit={onSubmit}>
              <Field>
                <input id="email" name="email" type="email" placeholder="Email" required />
                <span className="icon"><MailIcon /></span>
              </Field>

              <Field>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Password"
                  required
                />
                <span className="icon"><LockIcon /></span>
              </Field>

              <Row>
                <label>
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#">Forgot password?</a>
              </Row>

              <Button type="submit">Sign In</Button>

              <p
                style={{
                  textAlign: "center",
                  marginTop: 14,
                  color: "rgba(255,255,255,.85)",
                }}
              >
                Don’t have an account?{" "}
                <a href="#" style={{ color: "#fff", fontWeight: 700 }}>
                  Sign up
                </a>
              </p>
            </form>
          </Panel>
        </Right>
      </Grid>
    </Card>
  );
}

export default LoginCard;
