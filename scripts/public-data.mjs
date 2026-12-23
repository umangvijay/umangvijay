// GitHub's built-in workflow token is scoped to this public profile repo.
// Never use a personal token in this workflow. Only publish aggregate fields.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const query = `query ($after: String) {
  user(login:"umangvijay") {
    followers { totalCount }
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
    repositories(privacy:PUBLIC, ownerAffiliations:OWNER, isFork:false, first:40, after:$after) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name stargazerCount forkCount
        languages(first:100, orderBy:{field:SIZE, direction:DESC}) {
          totalSize edges { size node { name color } }
        }
      }
    }
  }
}`
export function collect(){
  let cursor, profile
  const repos = []
  do {
    const args=['api','graphql','-f','query='+query]
    if(cursor) args.push('-f','after='+cursor)
    const result = JSON.parse(execFileSync('gh',args,{encoding:'utf8',maxBuffer:4e6}))
    assert(!result.errors)
    const u=result.data.user
    profile ??= u
    repos.push(...u.repositories.nodes)
    const page=u.repositories.pageInfo
    cursor=page.hasNextPage && page.endCursor
  } while(cursor)
  const calendar=profile.contributionsCollection.contributionCalendar
  const days=calendar.weeks.flatMap(w=>w.contributionDays.map(d=>[d.date,d.contributionCount]))
  console.log("Calendar",days.length,days[0]?.[0],days.at(-1)?.[0])
  assert(days.length>=364 && days.length<=371)
  const total=days.reduce((n,[,v])=>n+v,0)
  assert.equal(total,calendar.totalContributions)
  let active=0, best=0, streak=0
  for(const [,v] of days){
    if(v){active++;streak++;best=Math.max(best,streak)} else streak=0
  }
  const sizes=new Map()
  let bytes=0,stars=0,forks=0
  for(const repo of repos){
    stars+=repo.stargazerCount
    forks+=repo.forkCount
    if(repo.name.toLowerCase()==='umangvijay') continue // exclude this generated profile
    bytes+=repo.languages.totalSize
    for(const {size,node} of repo.languages.edges){
      sizes.set(node.name,(sizes.get(node.name)||0)+size)
    }
  }
  assert(bytes>0)
  const languages=[...sizes].sort((a,b)=>b[1]-a[1]).slice(0,5)
  const other=bytes-languages.reduce((s,[,n])=>s+n,0)
  if(other>0)languages.push(['Other',other])
  return {
    updated:new Date().toISOString().slice(0,16)+'Z',total,active,best,
    repos:repos.length,stars,forks,followers:profile.followers.totalCount,
    languages,bytes,days
  }
}
