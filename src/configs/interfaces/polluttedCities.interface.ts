
export interface ICitiesResult {
    data:ICitiesResponse
   
}

interface ICitiesResultMeta {
    page:number;
    totalPages:number
}

interface ICitiesResponse {
 meta: ICitiesResultMeta;
    results: [ICitiesResults];
}


export interface ICitiesResults {
    name:string;
    pollution:number;
}