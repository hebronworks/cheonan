// 이번 방문에서 천안 페이지를 거쳐 왔는지. 거쳐 왔으면 "이전"이 보던 위치로 돌아간다.
let visited = false;
export const markVisited = () => { visited = true; };
export const wasVisited = () => visited;
