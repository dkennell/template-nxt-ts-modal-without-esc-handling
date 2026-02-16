export default function Modal({open, onClose, children}: {open: boolean, onClose: () => void, children: React.ReactNode}){

	if (!open) return null
	return(
		<div className="fixed flex justify-center items-center inset-0 bg-black/50" onClick={onClose}>
			<div className="w-100 h-1/3 bg-white p-10 rounded" onClick={(e) => e.stopPropagation()}>
				{ children }
			</div>
		</div>
	)
}
