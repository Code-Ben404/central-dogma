// Full name mappings for mRNA codons
const codonMap = {
    'UUU': 'Phenylalanine', 'UUC': 'Phenylalanine', 'UUA': 'Leucine', 'UUG': 'Leucine',
    'CUU': 'Leucine', 'CUC': 'Leucine', 'CUA': 'Leucine', 'CUG': 'Leucine',
    'AUU': 'Isoleucine', 'AUC': 'Isoleucine', 'AUA': 'Isoleucine', 'AUG': 'Methionine',
    'GUU': 'Valine', 'GUC': 'Valine', 'GUA': 'Valine', 'GUG': 'Valine',
    'UCU': 'Serine', 'UCC': 'Serine', 'UCA': 'Serine', 'UCG': 'Serine',
    'CCU': 'Proline', 'CCC': 'Proline', 'CCA': 'Proline', 'CCG': 'Proline',
    'ACU': 'Threonine', 'ACC': 'Threonine', 'ACA': 'Threonine', 'ACG': 'Threonine',
    'GCU': 'Alanine', 'GCC': 'Alanine', 'GCA': 'Alanine', 'GCG': 'Alanine',
    'UAU': 'Tyrosine', 'UAC': 'Tyrosine', 'UAA': 'Stop', 'UAG': 'Stop',
    'CAU': 'Histidine', 'CAC': 'Histidine', 'CAA': 'Glutamine', 'CAG': 'Glutamine',
    'AAU': 'Asparagine', 'AAC': 'Asparagine', 'AAA': 'Lysine', 'AAG': 'Lysine',
    'GAU': 'Aspartic Acid', 'GAC': 'Aspartic Acid', 'GAA': 'Glutamic Acid', 'GAG': 'Glutamic Acid',
    'UGU': 'Cysteine', 'UGC': 'Cysteine', 'UGA': 'Stop', 'UGG': 'Tryptophan',
    'CGU': 'Arginine', 'CGC': 'Arginine', 'CGA': 'Arginine', 'CGG': 'Arginine',
    'AGU': 'Serine', 'AGC': 'Serine', 'AGA': 'Arginine', 'AGG': 'Arginine',
    'GGU': 'Glycine', 'GGC': 'Glycine', 'GGA': 'Glycine', 'GGG': 'Glycine'
};

function getComplementaryDNA(dna) {
    const pairs = {'A': 'T', 'T': 'A', 'C': 'G', 'G': 'C'};
    return dna.split('').map(base => pairs[base] || base).join('');
}

function transcribeToMRNA(dnaTemplate) {
    const pairs = {'A': 'U', 'T': 'A', 'C': 'G', 'G': 'C'};
    return dnaTemplate.split('').map(base => pairs[base] || base).join('');
}

function analyzeSequence() {
    // Sanitize input: uppercase and remove anything that isn't A, T, C, or G
    const rawInput = document.getElementById('sequence').value.toUpperCase().replace(/[^ATCG]/g, '');
    const isTemplate = document.getElementById('isTemplate').checked;

    if (!rawInput) {
        alert("Please enter a valid DNA sequence containing A, T, C, or G.");
        return;
    }

    let templateStrand, transcribedMRNA;

    if (isTemplate) {
        // If it's already the template strand, mRNA is the RNA complement
        templateStrand = rawInput;
        transcribedMRNA = transcribeToMRNA(rawInput);
    } else {
        // If it's a coding strand, generate the template (DNA complement)
        // mRNA is basically the coding strand with T replaced by U
        templateStrand = getComplementaryDNA(rawInput);
        transcribedMRNA = rawInput.replace(/T/g, 'U');
    }

    // Split mRNA into groups of 3 (codons)
    let codons = [];
    for (let i = 0; i < transcribedMRNA.length; i += 3) {
        codons.push(transcribedMRNA.substring(i, i + 3));
    }

    // Map codons to full protein names
    let proteins = codons.map(codon => {
        if (codon.length < 3) return '(Incomplete)';
        return codonMap[codon] || '(Unknown)';
    });

    // Output to the DOM
    document.getElementById('outTemplate').innerText = templateStrand;
    document.getElementById('outMRNA').innerText = transcribedMRNA;
    document.getElementById('outCodons').innerText = codons.join('-');
    document.getElementById('outProteins').innerText = proteins.join(' - ');
    
    // Unhide results
    document.getElementById('resultsBox').classList.remove('hidden');
}