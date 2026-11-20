export type VentMessage = { role: 'user' | 'assistant'; content: string };

// Short, local examples used when the live model isn't enabled for this visitor.
export function ventDemoReply(messages: VentMessage[]): string {
  const latest = messages.at(-1)?.content ?? '';
  const recent = messages.filter(message => message.role === 'user').slice(-4).map(message => message.content).join(' ');
  const wantsAdvice = /怎么办|该怎么|我能做什么|给我.{0,5}建议|帮我想个?办法|你觉得我该/.test(latest);
  const wantsListening = /别.{0,3}建议|不想.{0,5}(建议|分析)|只想.{0,4}(说|吐槽|有人听)|就想.{0,4}(说|骂|吐槽)/.test(latest);
  const upset = /操|他妈|去他|妈的|傻逼|垃圾|气炸|气死|气疯/.test(latest);

  if (wantsListening) return '好，你说。我先听，不急着帮你找办法。刚才那段要是还有没说完的，你可以接着说。';
  if (upset) return '这事把你气得够呛。先不用把话说得体面，也不用急着做决定。你慢慢说，刚才最让你火大的是什么？';
  if (wantsAdvice && /领导|同事|工作|会上|开会/.test(recent)) {
    return '刚才那件事，要不先把要确认的工作问题和心里那口气分开？要是你想弄清对方到底让你改什么，可以等情绪没那么冲时问一句：「你最希望我先改哪一处？能给个例子吗？」这只是一个选项，怎么开口还得看你们平时怎么相处。';
  }
  if (wantsAdvice) return '我们可以一起想。你最想先处理的是那件事本身，还是不知道接下来怎么开口？先挑眼下最卡的那一点就好。';
  if (/当众|点名|公开批评/.test(latest)) return '被当着一群人的面这么说，光是那一刻就够难受了。就算事情本身有得改，被这样指出来还是会委屈。你愿意的话，可以接着说当时发生了什么。';
  if (/吵架|分手|伴侣|冷战|不回我|对象/.test(latest)) return '听起来，这段关系里有些话还卡在你心里。你不用现在就决定回不回、和不和好。刚才最让你难受的是哪一句？';
  if (/低落|没劲|撑不住|孤单|很累|什么都不想做/.test(latest)) return '听起来你已经很累了。到了这里，可以只说一点，甚至说不清也行。想从今天哪段开始就从哪段开始。';
  if (messages.length > 1) return '嗯，我在听。你刚才又补了一点，前面的事也还在这里。先不用急着总结，你想说到哪里就说到哪里。';
  return '我在。你可以从最想说的那一句开始，哪怕只是随口吐槽。今天什么事让你想找人说一会儿？';
}
