'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{backgroundColor:'#0F172A',color:'white',
      marginTop:'auto'}}>
      <div style={{maxWidth:1280,margin:'0 auto',
        padding:'64px 24px 32px'}}>
        <div style={{display:'grid',
          gridTemplateColumns:'repeat(4,1fr)',
          gap:40}}>
          
          <div>
            <div style={{display:'flex',alignItems:'center',
              gap:8,marginBottom:12}}>
              <div style={{width:32,height:32,
                backgroundColor:'#4F46E5',borderRadius:8,
                display:'flex',alignItems:'center',
                justifyContent:'center',color:'white',
                fontWeight:'bold',fontSize:14}}>E</div>
              <span style={{fontSize:20,fontWeight:700,
                color:'white'}}>EduFind</span>
            </div>
            <p style={{color:'#94A3B8',fontSize:14,
              lineHeight:1.6}}>
              Helping students find their perfect college 
              with verified data and smart tools.
            </p>
          </div>

          <div>
            <h4 style={{color:'white',fontWeight:600,
              marginBottom:16,fontSize:15}}>Explore</h4>
            {[
              {label:'All Colleges',href:'/colleges'},
              {label:'Compare Colleges',href:'/colleges/compare'},
              {label:'Predictor Tool',href:'/predictor'},
              {label:'Discussion Forum',href:'/qa'},
            ].map(l => (
              <Link key={l.label} href={l.href} style={{
                display:'block',color:'#94A3B8',fontSize:14,
                marginBottom:10,textDecoration:'none'}}
                onMouseEnter={e=>(e.currentTarget.style.color='white')}
                onMouseLeave={e=>(e.currentTarget.style.color='#94A3B8')}>
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{color:'white',fontWeight:600,
              marginBottom:16,fontSize:15}}>Company</h4>
            {[
              {label:'About Us',href:'#'},
              {label:'Contact',href:'#'},
              {label:'Privacy Policy',href:'#'},
              {label:'Terms of Service',href:'#'},
            ].map(l => (
              <Link key={l.label} href={l.href} style={{
                display:'block',color:'#94A3B8',fontSize:14,
                marginBottom:10,textDecoration:'none'}}
                onMouseEnter={e=>(e.currentTarget.style.color='white')}
                onMouseLeave={e=>(e.currentTarget.style.color='#94A3B8')}>
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{color:'white',fontWeight:600,
              marginBottom:16,fontSize:15}}>Popular</h4>
            {[
              'IIT Colleges',
              'NIT Colleges',
              'MBA Colleges',
              'Top Placement',
              'Engineering Colleges',
            ].map(l => (
              <Link key={l} href="/colleges" style={{
                display:'block',color:'#94A3B8',fontSize:14,
                marginBottom:10,textDecoration:'none'}}
                onMouseEnter={e=>(e.currentTarget.style.color='white')}
                onMouseLeave={e=>(e.currentTarget.style.color='#94A3B8')}>
                {l}
              </Link>
            ))}
          </div>
        </div>

        <div style={{borderTop:'1px solid #1E293B',
          marginTop:48,paddingTop:24,
          display:'flex',justifyContent:'space-between',
          alignItems:'center',flexWrap:'wrap',gap:8}}>
          <p style={{color:'#64748B',fontSize:14,margin:0}}>
            2026 EduFind. All rights reserved.
          </p>
          <p style={{color:'#64748B',fontSize:14,margin:0}}>
            Made with love for Indian students
          </p>
        </div>
      </div>
    </footer>
  )
}
