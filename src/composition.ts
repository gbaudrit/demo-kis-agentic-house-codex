export type Piece = {
  id: string;
  path: string;
  layer: number;
};

export function availablePieces(pieces: Piece[], assets: Record<string, string>) {
  return pieces
    .flatMap((piece) => {
      const asset = assets[piece.path];

      return asset ? [{ ...piece, asset }] : [];
    })
    .sort((first, second) => first.layer - second.layer);
}

export function compositionText(pieces: Piece[], total: number) {
  if (pieces.length === 0) {
    return {
      caption: 'No house pieces are available yet.',
      description: 'Empty canvas. No house pieces are available yet.',
    };
  }

  const caption = `${pieces.length} of ${total} house pieces available.`;
  const pieceNames = new Intl.ListFormat('en').format(pieces.map((piece) => piece.id));
  const composition = pieces.length === total ? 'Complete house' : 'Partial house';

  return { caption, description: `${composition} showing ${pieceNames}.` };
}
