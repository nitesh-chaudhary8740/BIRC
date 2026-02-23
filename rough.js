const formData={ qualifyingRequirements: {
      totalPosts: '',
      categories: {
        'General': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'OBC(CL)': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'OBC(NCL)': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'SC': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'ST': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'EWS': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'SEBC': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'VH': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'HH': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'OH': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
        'Physical Disability': { posts: 0, ageRelax: 0, minMarks: 0, fees: 0, selected: false },
      }} }
      const objectEntries = Object.entries(formData.qualifyingRequirements.categories)
      console.log(objectEntries)
      objectEntries.forEach(([n , d],i)=>{
          console.log(`${i}-name: ${n} data: ${d}`)
      })
      const arr = [2,1,4]
      const [a,b,c ] = arr;
      console.log(c,b,a)