import BoardList from "../components/board/BoardList";

export default function board(){
    return (
        <div>
            <h2 className="text-2xl font-semibold m-15">게시판 목록</h2>
            <BoardList />
        </div>
        
    )
}