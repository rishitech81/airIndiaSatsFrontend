// export const _url = process.env.REACT_APP_BASE; //'/dev'

export const _url = "./"; 

export function getBrowserInfo() {
  const userAgent = navigator.userAgent;

  if (/chrome|crios|crmo/i.test(userAgent) && !/edge|edg/i.test(userAgent)) {
    return "Chrome";
  } else if (
    /safari/i.test(userAgent) &&
    !/chrome|crios|crmo/i.test(userAgent)
  ) {
    return "Safari";
  } else if (/firefox|fxios/i.test(userAgent)) {
    return "Firefox";
  } else if (/edg/i.test(userAgent)) {
    return "Edge";
  } else {
    return "Other";
  }
}
