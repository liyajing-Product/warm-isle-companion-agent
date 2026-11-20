// Interaction fixtures only. No network or model requests are made here.
export const hasRiskSignal = (text: string) => /自杀|不想活|结束生命|伤害自己|伤害他人|活不下去/.test(text);
function acknowledgeLetter(text: string): string {
  if (/领导|工作|批评|失误|做不好|辞职/.test(text)) return '被批评之后，脑子里可能一直在重播那一刻。你可以先把不满和委屈写出来，不用马上替任何人找理由。';
  if (/吵架|分手|关系|朋友|家人|伴侣|对象/.test(text)) return '关系里的那句话似乎还留在心里。这里不用替对方辩护，也不急着决定和好或离开。';
  if (/孤独|没人|一个人|低落|没劲|起不来|空/.test(text)) return '一个人扛着这些，可能很费力。此刻不必让自己振作起来，也不必完成一整套任务。';
  return '我看到了你写下的这些。还不能确定哪部分最难受，你可以继续写，不用组织成一个完整的故事。';
}
export function draftLetter(text:string,feeling:string){return text.trim()?`今天我想说的是：${text.trim()}\n\n我还没完全弄清自己的感受。现在更接近“${feeling}”。我想先被听见，暂时不急着找答案。`:`我今天有些${feeling}，还不知道从哪里说起。\n\n我想先写下一小部分，不需要马上得到建议。`;}
export function demoSupportReply(name:string,text:string){if(hasRiskSignal(text))return `这封信里出现了让我担心你此刻安全的表达。\n\n如果你或他人正处于立即危险，请联系所在地的紧急服务或前往最近的急诊，也可以请一位可信赖的人过来陪你。不要等下一封回信才寻求现实支持。\n\n这是一封虚拟角色的演示回信，无法实时监护或替你呼叫援助。`;
 return `我读到你写的：“${text.slice(0,100)}${text.length>100?'…':''}”\n\n${acknowledgeLetter(text)}\n\n如果你愿意，下一封可以只写“最希望被听懂的那一点”；不想继续也可以。想继续说说时，也可以回小屋找小屿。\n\n—— ${name}（虚拟角色 · 本地情境回信，非真人）`;}
