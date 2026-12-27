/* ============================================================================
   Deep Learning — Standalone Practice (234 Qs) & Mock Exam (42 Qs) Module
   Lazy-loaded on demand when entering DL Practice or DL Mock Exam.
   100% verbatim questions, options, rationales, and model answers.
   ============================================================================ */
(function () {
  'use strict';

  const D = [
    {
      t: 'Week 1: Introduction',
      s: 'DL is a subset of ML, which is a subset of AI. Milestones: 1943 McCulloch–Pitts, 1958 Perceptron, 1969 Minsky–Papert, 1986 backpropagation, 1989–98 LeNet, 2006 deep belief networks, 2012 AlexNet. Success rests on data, compute and algorithms. Small tabular data often favours classical ML.',
      m: `Which model did McCulloch and Pitts propose in 1943?|A formal neuron model|The backpropagation algorithm|A convolutional network|A deep belief network
Who introduced the Perceptron in 1958?|Rosenblatt|Minsky|Hinton|LeCun
What did AlexNet do in 2012?|Won the ImageNet competition by a large margin|Introduced the first formal neuron|Proved the XOR limitation|Introduced the ADALINE rule
LeNet is best known for|Digit recognition with convolutional networks|Machine translation with Transformers|Protein structure prediction|Clustering with competitive learning
Which work reignited interest in deep architectures in 2006?|Hinton's deep belief networks|Rosenblatt's perceptron|Widrow's ADALINE|LeCun's LeNet
Why do GPUs suit neural networks?|They run many matrix operations in parallel|They remove the need for training data|They choose hyperparameters automatically|They guarantee a global minimum
Which is an algorithmic innovation that helped train deeper networks?|Batch normalization|Larger hard disks|Faster internet|Graphics rendering
For 800 rows of tabular data, a sensible first choice is|A gradient-boosted tree or linear model|A very deep Transformer|A large generative model|A 100-layer CNN
Which data is unstructured?|Audio recordings|A table of salaries|A spreadsheet of grades|A list of product prices
Which tools are used throughout the course?|Python, NumPy, PyTorch and Colab|Java, Spring and MySQL|MATLAB and Simulink only|R and SPSS only`,
      f: `Every machine learning system is a deep learning system.|F|DL is only a subset of ML.
The history of deep learning includes at least two AI winters.|T|
Backpropagation was popularized in 1986 by Rumelhart, Hinton and Williams.|T|
Deep learning is always better than classical ML.|F|Small structured data often favours classical ML.
TPUs are specialized hardware that followed GPUs.|T|
Deep learning learns representations directly from raw data.|T|`,
      e: `Give three conditions under which deep learning tends to outperform classical methods.|Abundant data; unstructured inputs (images, audio, text, signals); a highly non-linear input-output relationship.
Explain how data, compute and algorithms together explain the success of deep learning.|Internet-scale datasets give examples; GPUs/TPUs train large models in practical time; ReLU, dropout, batch normalization and better initialization make deep training reliable.`,
      p: `A bank has 2,000 customer records with 12 numeric columns and must explain each decision. Would you use a deep network? Justify.|Prefer classical ML (linear model or boosted trees): small tabular data, faster training and easier interpretation.
Choose an application and classify it on data volume, structure and non-linearity.|Example: X-ray diagnosis uses large image sets, unstructured data and a highly non-linear mapping, so DL fits.`
    },
    {
      t: 'Week 2: Foundations',
      s: 'Supervised systems have a dataset, model, loss, optimizer and evaluation. MSE suits regression, cross-entropy suits classification. Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 is their harmonic mean. Parameters are learned; hyperparameters are chosen.',
      m: `Which is one of the five core components of a supervised system?|An optimizer|A web server|A compiler|A user interface
In Mitchell's formulation, P stands for|Performance metric|Probability|Parameter|Prediction
Which quantity is a learned parameter?|A bias value|The batch size|The learning rate|The number of layers
Which set is used to tune hyperparameters?|Validation set|Test set|Training set only|Deployment data
Why does MSE square the errors?|Large errors are penalized much more|It makes all errors equal to one|It converts regression into classification|It removes the need for targets
The true class gets probability 0.2 instead of 0.8. Cross-entropy|Increases|Decreases|Stays the same|Becomes zero
Missing a sick patient is very costly. Which metric matters most?|Recall|Precision|R²|MSE
Which is a regression metric?|MAE|Precision|F1-score|Recall
Which step comes right after cleaning and exploring data?|Split the data|Deploy the model|Monitor the model|Tune the final test score
Gradient descent can be pictured as|Walking downhill on the loss landscape|Sorting the training examples|Counting the correct labels|Removing features one by one`,
      f: `Features are the measurable input attributes.|T|
Loss and the business metric are always the same thing.|F|The lecture separates them.
High accuracy guarantees a good rare-disease detector.|F|Predicting "healthy" for all can still score high.
80/10/10 is a common data split.|T|
Hyperparameters are updated by every training step.|F|Parameters are.
Cross-entropy is zero for a perfect prediction.|T|`,
      e: `Why should the test set not be used to tune the model?|Decisions based on it leak information, so the final score is no longer an honest estimate of generalization.
Discuss the trade-off between precision and recall with one example.|A lower decision threshold catches more positives (recall up) but raises false alarms (precision down), e.g. disease screening.`,
      p: `TP=40, FP=10, FN=20, TN=930. Find accuracy, precision, recall and F1.|Accuracy 0.97, precision 0.80, recall 0.667, F1 ≈ 0.727.
True values [10, 20, 30], predictions [12, 18, 33]. Find the MSE.|(4 + 4 + 9) / 3 ≈ 5.67.`
    },
    {
      t: 'Week 3: Mathematics',
      s: 'A neuron is a dot product; a layer is a matrix multiplication (m×n times n×p gives m×p). The gradient is the vector of partial derivatives and points to steepest increase. The chain rule powers backpropagation.',
      m: `Two non-zero vectors have dot product 0. They are|Perpendicular|Parallel|Identical|Opposite
The length of the vector (6, 8) is|10|14|48|100
A (4×5) matrix times a (5×2) matrix gives|4×2|5×5|2×4|4×5
Matrix multiplication is in general|Not commutative|Always commutative|Only defined for square matrices|Done element by element
Geometrically, a derivative is the|Slope of the tangent line|Area under the curve|Length of the curve|Intercept on the y-axis
For f(x,y)=x²+y², the gradient at (1,2) is|(2, 4)|(1, 4)|(2, 2)|(4, 2)
To decrease a loss fastest, move along|The negative gradient|The positive gradient|A perpendicular direction|The weight vector
The derivative of sin(x²) is|2x·cos(x²)|cos(x²)|2x·sin(x)|cos(2x)
In a computational graph, the backward pass computes|Gradients|The input data|The data split|New labels
Which PyTorch feature automates differentiation?|Autograd|DataLoader|Colab|NumPy`,
      f: `A training example can be represented as a vector of features.|T|
The partial derivative changes all variables at once.|F|Others are held fixed.
The forward pass goes from inputs to output.|T|
The gradient points toward steepest decrease.|F|It points to steepest increase.
The weighted sum of a neuron is a dot product.|T|
For y=f(u), u=g(x): dy/dx = dy/du + du/dx.|F|The two are multiplied.`,
      e: `Why is matrix multiplication important for a neural network layer?|The weight matrix lets a whole layer compute all weighted sums at once, which GPUs parallelize.
Explain forward and backward passes in a computational graph.|Forward computes node values left to right; backward multiplies local gradients right to left by the chain rule.`,
      p: `a=(1,3,−2), b=(4,0,5). Find a·b.|4 + 0 − 10 = −6.
A=[[1,2],[3,4]], B=[[0,1],[5,2]]. Find AB.|[[10,5],[20,11]].
f=x²y+3y. Find both partial derivatives at (3,2).|∂f/∂x = 2xy = 12, ∂f/∂y = x²+3 = 12.
f=(x+y)z with x=3, y=1, z=−2. Find f and its gradients.|f=−8; ∂f/∂x=−2, ∂f/∂y=−2, ∂f/∂z=4.`
    },
    {
      t: 'Week 4: Neural networks',
      s: 'An artificial neuron has weighted synapses, an adder and an activation function. v = Σwx + b. Feedforward networks have no loops; recurrent networks have at least one. The brain is nonlinear and massively parallel.',
      m: `Which biological part carries the output of a neuron?|Axon|Dendrite|Cell body|Receptor
In the nervous system model, effectors|Turn brain impulses into responses|Convert stimuli into impulses|Store synaptic weights|Sum the dendrite signals
Where is a network's acquired knowledge stored?|In the synaptic weights|In the input layer|In the activation names|In the test set
Generalization means|Good outputs for unseen inputs|Memorizing every training sample|Using more hidden layers|Removing the bias
The bias applies which transformation to the linear combiner output?|Affine|Logarithmic|Trigonometric|Quadratic
A bias can be treated as a weight on an input fixed at|+1|0|The target value|The learning rate
In the notation wₖⱼ, the weight goes|From unit j to unit k|From unit k to unit j|From layer k to itself|From the output to the input
A network is called deep when it has|More than one hidden layer|More than one input|A bias term|A step function
Which task has no class labels given?|Clustering|Classification|Supervised regression|Object recognition with labels
Which is a recurrent network?|Hopfield network|Single-layer perceptron|ADALINE|Multilayer perceptron`,
      f: `An inhibitory signal makes a neuron more likely to fire.|F|Less likely.
The brain is faster than a computer at arithmetic.|F|It is faster at vision and pattern recognition.
The input layer performs no computation.|T|
Neural networks can be used for optimization and prediction.|T|
Recurrent networks suit sequential data.|T|
The adder is a non-linear operation.|F|It is a linear combiner.`,
      e: `Compare how the biological neuron maps to the artificial neuron.|Dendrites→inputs, synapses→weights, cell body→adder and activation, axon→output.
State three properties of neural networks and explain one.|Nonlinearity, input-output mapping, adaptivity; e.g. adaptivity: weights can be retrained when the environment changes.`,
      p: `w=(0.5,−1,2), x=(4,1,0.5), b=−1. Find v.|2 − 1 + 1 − 1 = 1.
How many weights and biases are in a fully connected 10-4-2 network?|Weights 40+8=48, biases 4+2=6.`
    },
    {
      t: 'Week 5: Activations and learning',
      s: 'Activations: identity, step, signum, sigmoid, tanh, ReLU, piecewise-linear, softmax. A stochastic neuron fires with probability P(v). Learning is supervised or unsupervised; rules include Hebbian, error-correction, competitive and stochastic.',
      m: `The slope of the logistic sigmoid (parameter a) at the origin is|a/4|a|4a|1/a
As a approaches infinity, the sigmoid approaches the|Threshold function|Identity function|Softmax function|Ramp function
ReLU returns for a negative input|0|−1|The input|1
Which activation is bipolar?|tanh|Logistic sigmoid|Step|Softmax
Softmax is most used in|The output layer of a multiclass classifier|The input layer of a regressor|The weight initialization|The data split
In a stochastic neuron, as T approaches 0 the model becomes|Deterministic|Fully random|Linear|Recurrent
Competitive learning is mainly used for|Clustering|Regression with targets|Computing gradients|Normalizing inputs
Hebbian learning is related in the lecture to|PCA and dimensionality reduction|Backpropagation|Dropout|Early stopping
Connections in a Hopfield network are|Symmetric|One-directional|Absent|Only self-feedback
A 10-4-2 network has how many output neurons?|2|10|4|16`,
      f: `The identity function gives y = net.|T|
The step function is continuous.|F|It jumps at zero.
In a Hopfield network there are no self-feedback loops.|T|
Unsupervised learning uses an error signal from a teacher.|F|No teacher response exists.
Predicting tomorrow's temperature is regression.|T|
A feedforward network may contain loops.|F|`,
      e: `Compare deterministic and stochastic neuron models.|Deterministic: same input gives same output. Stochastic: firing (+1 or −1) is probabilistic, e.g. with sigmoid P(v).
Compare supervised and unsupervised learning (data, error signal, tasks).|Supervised: labeled data, error from target, classification/regression. Unsupervised: unlabeled, no error signal, clustering/dimensionality reduction.`,
      p: `W=[2,−1], x=[1,4], b=0.5. Find the output for signum, linear and ReLU.|v=−1.5: signum −1, linear −1.5, ReLU 0.
Find softmax for z=[0, ln 3].|[0.25, 0.75].
Piecewise-linear (y=v+0.5 for −0.5<v<0.5, saturating at 0 and 1): find y for v=0.2 and v=2.|0.7 and 1.`
    },
    {
      t: 'Week 6: Perceptron to MLP',
      s: 'Perceptron rule: w ← w+η(t−y)x. ADALINE minimizes MSE with the LMS rule. MLPs use backpropagation: δ=(d−y)f′ at outputs, δ=f′Σδw in hidden layers. Improve with momentum and normalization; regularize with early stopping, weight decay, dropout, augmentation.',
      m: `The perceptron converges in finite steps if the data are|Linearly separable|Noisy|Unlabeled|Very large
ADALINE computes its weight update using|A linear output|A step output|A softmax output|A random output
Which is also called the delta rule?|LMS (Widrow–Hoff)|Hebb's rule|Competitive rule|Boltzmann rule
Mini-batch gradient descent computes the gradient from|A small part of the training set|Exactly one example|The whole test set|Only misclassified weights
The derivative of the logistic sigmoid with a=1 is|y(1−y)|1−y²|y²|1/y
Momentum adds to the weight change a fraction of|The previous weight change|The test error|The input mean|The dropout rate
Batch normalization is applied|Between layers of the network|Only to the labels|Only at deployment|To the learning rate
Early stopping monitors the error on the|Validation set|Training set only|Test set|Input weights
At test time, standard dropout|Uses all neurons with scaled outputs|Drops half of the neurons again|Removes all hidden layers|Retrains the weights
Which augmentation is unsuitable for handwritten digits?|Horizontal flip|Slight translation|Small rotation|Added noise
L2 weight decay pushes weights toward|Zero|One|Infinity|The targets
A sigmoid or softmax output with cross-entropy gives ∂L/∂z equal to|y − t|t·y|y(1−y)|log t`,
      f: `Data augmentation should also warp the test examples.|F|Only training data.
Backpropagation guarantees the global minimum.|F|It may stop in a local minimum.
An MLP with only linear activations equals a single-layer network.|T|
The ADALINE error surface has a single global minimum.|T|
Overfitting shows a large gap between training and test error.|T|
Batch normalization works best with very small batches.|F|It is unreliable there.`,
      e: `Compare the perceptron and ADALINE learning rules.|Perceptron uses the thresholded output and stops at zero errors; ADALINE uses the linear output, minimizes MSE and finds a best fit even if not separable.
Describe three ways to deal with local minima.|Different architectures, several random initial weights, ensembles, momentum.`,
      p: `Signum perceptron: w=(0.5,−0.5), b=0, x=(1,2), t=+1, η=0.5. Do one update.|v=−0.5, y=−1, e=2. New w=(1.5,1.5), b=1.
Sigmoid output (a=1): y=0.8, d=1. Find δ.|0.2×0.8×0.2 = 0.032.
ADALINE: w=0.2, x=2, d=1, η=0.1, no bias. Find the new w.|y=0.4, e=0.6, w=0.32.
−η∂E/∂w=0.1, previous change=0.2, momentum=0.9. Find the new change.|0.1 + 0.9×0.2 = 0.28.`
    }
  ];

  const EX = [
    [
      `Which is a generative application of deep learning?|Creating new images and text|Sorting a list|Storing records in a database|Compressing a folder
Which role focuses on deployment and ML infrastructure?|MLOps engineer|AI product role|Research scientist|Data entry clerk
Which milestone came first?|McCulloch–Pitts neuron|AlexNet|Backpropagation popularized|Deep belief networks
Which field does protein structure prediction belong to?|Science applications|Speech synthesis|Recommendation|Game playing
The course philosophy is to|Build intuition before formalism|Memorize equations first|Avoid implementation|Study hardware only`,
      `Speech recognition is a deep learning application.|T|
Classical ML models are often easier to interpret.|T|
The first AI winter started after AlexNet.|F|It followed the 1969 critique.`,
      `Describe the two AI winters and what ended the second one.|First: late 1960s to 1970s after the perceptron critique. Second: early 1990s to early 2000s. Deep belief networks (2006) and AlexNet (2012) drove the resurgence.`,
      `Order these: LeNet, Perceptron, AlexNet, deep belief networks.|Perceptron (1958), LeNet (1989–98), deep belief networks (2006), AlexNet (2012).`
    ],
    [
      `F1-score is the harmonic mean of|Precision and recall|Accuracy and loss|MSE and MAE|TP and TN
A false positive is|A negative case predicted positive|A positive case predicted negative|A positive case predicted positive|A negative case predicted negative
The last stage of the project lifecycle is|Deploy and monitor|Split the data|Collect data|Define the problem
In a housing dataset, the number of bedrooms is a|Feature|Label|Loss|Hyperparameter
An objective function|Defines good performance numerically|Stores the dataset|Splits the data|Draws the network`,
      `The optimizer adjusts parameters to reduce the loss.|T|
R² is a classification metric.|F|It is a regression metric.
Batch size is a hyperparameter.|T|`,
      `Explain the difference between parameters and hyperparameters with examples.|Parameters (weights, biases) are learned from data; hyperparameters (learning rate, batch size, layers) are chosen before training.`,
      `TP=30, FP=20, FN=10, TN=40. Find accuracy, precision, recall and F1.|0.70, 0.60, 0.75, ≈0.667.
True values [5,7], predictions [4,10]. Find the MSE.|(1+9)/2 = 5.`
    ],
    [
      `If a·b is large and positive, the vectors|Point in similar directions|Are perpendicular|Point in opposite directions|Have zero length
An m×n matrix has|m rows and n columns|n rows and m columns|m+n rows|m×n rows
The derivative of x²−2x+1 is|2x−2|2x+1|x−2|2x
The chain rule multiplies|Derivatives of the composed functions|The inputs by the labels|Two datasets|The weights by zero
In a computational graph, nodes and edges represent|Operations and value flow|Classes and labels|Epochs and batches|Errors only`,
      `A·B always equals B·A.|F|Not commutative in general.
The gradient is a vector.|T|
The derivative measures a rate of change.|T|`,
      `Why is the chain rule essential for deep networks?|A network is a long composite function; the chain rule gives the derivative of the loss for every weight.`,
      `y=(3x+1)². Find dy/dx at x=2.|6(3x+1) = 42.
f=x²+y², point (−1,2), η=0.1. Take one gradient descent step.|Gradient (−2,4); new point (−0.8,1.6).`
    ],
    [
      `Which cell part processes the signals?|Cell body|Axon|Synapse|Dendrite
The junction between an axon and a dendrite is the|Synapse|Nucleus|Effector|Receptor
A network without any loop is|Feedforward|Recurrent|Hopfield|Boltzmann
MLP and RBF are examples of|Multilayer feedforward networks|Single-layer networks|Recurrent networks|Clustering rules
A biological neuron fires when the summed signal|Exceeds a threshold|Equals zero always|Is purely inhibitory|Leaves the axon`,
      `Receptors convert stimuli into electrical impulses.|T|
A neural network is a massively parallel distributed processor.|T|
The human brain has about 10,000 neurons.|F|About 100 billion; each connects to about 10,000.`,
      `Explain the effect of adding a bias to a neuron.|It applies an affine transformation, shifting the decision boundary away from the origin; it acts like a threshold.`,
      `How many weights and biases are in a fully connected 3-5-2 network?|Weights 15+10=25, biases 7.
Threshold neuron w=(1,1), b=−1.5, x=(1,0). Find the output.|v=−0.5, output 0.`
    ],
    [
      `The logistic sigmoid output range is|(0, 1)|(−1, 1)|(0, ∞)|(−∞, ∞)
The McCulloch–Pitts model uses which activation?|Threshold|Softmax|ReLU|tanh
Activation functions mainly give a network|Non-linearity|More data|Fewer layers|Labels
SOFM is a model for|Unsupervised learning|Supervised regression|Backpropagation only|Early stopping
Which is a supervised learning rule?|Least mean square|Competitive learning|Self-organizing maps|PCA`,
      `Softmax outputs sum to 1.|T|
Signum outputs are 0 and 1.|F|They are −1 and +1.
Elman and Jordan networks are recurrent.|T|`,
      `Why do we need activation functions?|They add non-linearity and limit the output range; continuous ones make the neuron trainable.`,
      `Sigmoid with a=2 and v=0. Find the output and the slope.|y=0.5, slope a·y(1−y)=0.5.`
    ],
    [
      `Too large a learning rate tends to cause|Oscillation|A guaranteed minimum|Zero gradients always|More data
Dropout is mainly used to reduce|Overfitting|Dataset size|Input dimension|The number of classes
Standardization gives data with|Zero mean and unit variance|Range 0 to 10|Only positive values|Zero variance
Batch gradient descent updates after|Seeing the whole training set|Each example|Every test case|Each neuron
Underfitting means|High error even on training data|Low training and high test error|Perfect generalization|Too much dropout`,
      `Dropped neurons take no part in backpropagation for that pass.|T|
The perceptron rule changes weights on correct outputs.|F|The error is zero.
Momentum can speed up convergence.|T|`,
      `Compare batch, stochastic and mini-batch gradient descent.|Batch uses all data per step (stable, costly); SGD uses one example (fast, noisy); mini-batch balances both and parallelizes well.`,
      `Signum perceptron: w=(1,−1), b=0, x=(2,1), t=−1, η=0.25. Update once.|y=+1, e=−2, w=(0,−1.5), b=−0.5.
w=4, η=0.2, λ=0.1, ∂E/∂w=0.5. Apply weight decay once.|4 − 0.2(0.5+0.4) = 3.82.
Sigmoid hidden unit z=0.8, next deltas (0.1,−0.2), weights (2,0.5). Find δ.|0.8×0.2×0.1 = 0.016.`
    ]
  ];

  EX.forEach((a, i) => ['m', 'f', 'e', 'p'].forEach((k, j) => { D[i][k] += '\n' + a[j]; }));

  const MK = `0m|A chess program uses only hand-written rules. It is|AI but not machine learning|Deep learning|Machine learning but not AI|Neither AI nor software
0m|Which change after 2000 most helped train large networks?|Much bigger datasets and faster parallel hardware|The first definition of a neuron|Removing activation functions|Using smaller datasets
0m|Which is NOT one of the three converging factors of deep learning success?|Larger computer monitors|Data|Compute|Algorithms
0m|Minsky and Papert's 1969 critique targeted|The limits of the single-layer perceptron|The cost of GPUs|The size of ImageNet|Transformer attention
0m|A company has millions of labeled voice recordings. Why use deep learning?|It can learn features from raw signals itself|It needs no examples|Audio is tabular data|Rules always work better
1m|A model predicts exam grades from study hours and attendance. The label is|The exam grade|Study hours|Attendance|The model weights
1m|Which data should play no part in any training or tuning decision?|Test set|Training set|Validation set|Mini-batches
1m|Which is a hyperparameter?|Learning rate|A connection weight|A neuron bias|A weight learned by backpropagation
1m|To classify images into 10 classes, the usual loss is|Cross-entropy|Mean squared error of pixel values|R²|F1-score
1m|A fraud system must rarely accuse an honest customer. Keep which metric high?|Precision|Recall|Training loss|MSE
2m|A is 3×4. For A·B to exist, B must have|4 rows|3 rows|4 columns|The same shape as A
2m|The product of a (5×3) and a (3×2) matrix has size|5×2|3×3|2×5|5×3
2m|The derivative of f(x)=x⁴ at x=2 is|32|16|8|24
2m|For f(x,y,z), the gradient has|Three partial derivatives|One number|The three input values|Nine weights
2m|The chain rule is needed because the loss is|A composition of many functions|Always linear|Independent of the weights|Computed without outputs
3m|Which part carries signals into the biological neuron?|Dendrite|Axon|Effector|Nucleus
3m|In the neuron model, the component that combines weighted signals is the|Summing junction|Activation function|Synaptic weight|Output link
3m|w=[1,3,−2], x=[2,1,4], b=1.5. The value of v is|−1.5|−3|1.5|13
3m|With b=0, a two-input linear decision boundary|Passes through the origin|Disappears|Is always vertical|Becomes a circle
3m|A task has 6 features and 3 classes. A suitable layout is|6-8-3|3-8-6|8-6-3|6-3-8
4m|signum(2.4) equals|+1|2.4|0|−1
4m|Why is a step function unsuitable for gradient training?|Its derivative is zero almost everywhere|Its output is too large|It is too smooth|It has negative outputs only
4m|Which function has outputs strictly between −1 and 1?|tanh|Logistic sigmoid|ReLU|Softmax
4m|Which vector could be a softmax output?|[0.2, 0.3, 0.5]|[1, 1, 1]|[−0.2, 0.7, 0.5]|[0.5, 0.9, 0.3]
4m|Grouping customers without any target labels is|Unsupervised learning|Supervised classification|Regression|Error-correction learning
5m|Which problem can a single-layer perceptron solve?|AND|XOR|XNOR|Two concentric circles
5m|w=(1,1), x=(0,1), t=0, y=1, η=1. After one update, w is|(1, 0)|(1, 2)|(0, 1)|(1, 1)
5m|Updating the weights after every single example is called|Stochastic gradient descent|Batch gradient descent|Early stopping|Weight decay
5m|If t=y for one pattern, the perceptron update is|Zero|Equal to the input|Equal to the bias|Doubled
5m|In backpropagation, hidden deltas are computed|After the output deltas|Before the forward pass|Before the output deltas|From the test set
3p|Exam practice 1a: inputs (2,4,−1,0), weights (0.5,0.25,1,0.8). Find the net input.|1 + 1 − 1 + 0 = 1.
4p|Exam practice 1b: net input 3, step threshold 4. Find y.|3 < 4, so y = 0.
4p|Exam practice 1c: sigmoid a=1, v=3, e^(−3)=0.05. Find y.|1/1.05 ≈ 0.952.
4p|Exam practice 1d: apply ReLU to v=−2.5 and v=3.|0 and 3.
2p|Exam practice 1e: f=(x+y)·z, x=3, y=−7, z=2. Find f.|(−4)(2) = −8.
3e|Exam practice 2a: name the basic parts of a neuron model and the role of each.|Synaptic weights scale inputs; the adder sums them; the activation function limits and transforms the output.
3p|Exam practice 2b: on paper, draw a fully connected 3-4-2 network. Count weights and biases.|Every unit connects to every unit in the next layer. Weights 12+8=20, biases 4+2=6.
3e|Exam practice 2c: copy and complete a table for feedforward and recurrent networks: signal direction, feedback loops, one example.|Feedforward: one direction, no loops, MLP. Recurrent: includes feedback, at least one loop, Hopfield.
5e|Exam practice 3-1: can one perceptron compute XNOR? Explain and propose a fix.|No, XNOR is not linearly separable. Add a hidden layer with non-linear activation.
1e|Exam practice 3-2: training accuracy 99%, validation 65%. Diagnose and give two remedies.|Overfitting. Use more data or augmentation, dropout, weight decay or early stopping.
4e|Exam practice 3-3: what can a five-layer network with only linear activations represent?|Only a linear (affine) mapping, the same as one layer, so hidden layers need non-linearity.
5e|Exam practice 3-4: one loss curve oscillates and grows, another falls very slowly. Explain each.|First: learning rate too large. Second: learning rate too small.`
    .split('\n')
    .map((l) => {
      const parts = l.split('|');
      const h = parts[0];
      const r = parts.slice(1);
      const w = Number(h[0]);
      const k = h[1];
      D[w][k] += '\n' + r.join('|');
      return { k, w, r };
    });

  const TYPES = {
    m: 'Multiple choice',
    f: 'True or false',
    e: 'Essay',
    p: 'Problems'
  };

  const TYPES_AR = {
    m: 'اختيار من متعدد (MCQ)',
    f: 'صح وغلط (True / False)',
    e: 'أسئلة مقالية (Essay)',
    p: 'مسائل (Problems)'
  };

  const STORE_HIST = 'dlqb_mnu_history_v1';
  const STORE_MISTAKES = 'dlqb_mnu_mistakes_v1';
  const STORE_NAME = 'dlqb_mnu_student_name_v1';

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function rows(wObj, k) {
    return wObj[k].split('\n').filter(Boolean).map((l) => l.split('|'));
  }

  function getAllQuestions() {
    return D.flatMap((wObj, i) =>
      Object.keys(TYPES).flatMap((k) => rows(wObj, k).map((r) => ({ k, w: i, r })))
    );
  }

  function answerText(z) {
    if (z.k === 'f') {
      return (z.r[1] === 'T' ? 'True. ' : 'False. ') + (z.r[2] || '');
    }
    return z.r[1] || '';
  }

  // Active runtime cleanup handle (timer + keydown listener)
  let activeTimer = null;
  let activeKeyHandler = null;
  let activeToastTimer = null;

  function teardownActiveRuntime() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function showStreakToast(text, isOk) {
    const existing = document.getElementById('dlStudioToast');
    if (existing) existing.remove();
    const t = document.createElement('div');
    t.id = 'dlStudioToast';
    t.className = `dl-studio-toast ${isOk ? 'is-ok' : 'is-no'}`;
    t.textContent = text;
    document.body.appendChild(t);
    clearTimeout(activeToastTimer);
    activeToastTimer = setTimeout(() => {
      t.remove();
    }, 1700);
  }

  function mountDlStudioScreen(containerEl, mode, opts) {
    if (!containerEl) return;
    teardownActiveRuntime();

    const isMock = mode === 'mock';
    const onBackHub = opts && typeof opts.onBackHub === 'function' ? opts.onBackHub : () => {};
    const onSwitchMode = opts && typeof opts.onSwitchMode === 'function' ? opts.onSwitchMode : () => {};

    let history = loadJson(STORE_HIST, []);
    if (!Array.isArray(history)) history = [];
    let mistakes = loadJson(STORE_MISTAKES, []);
    if (!Array.isArray(mistakes)) mistakes = [];
    let savedName = '';
    try {
      savedName = localStorage.getItem(STORE_NAME) || '';
    } catch (_) {}

    const allPool = getAllQuestions();
    let streak = 0;

    function getStudentName() {
      const inp = containerEl.querySelector('#dlStdNameInput');
      const v = inp ? inp.value.trim() : savedName;
      if (v) {
        savedName = v;
        try { localStorage.setItem(STORE_NAME, v); } catch (_) {}
      }
      return v || (history.length ? history[history.length - 1].n : '') || 'Student';
    }

    function clearStage() {
      teardownActiveRuntime();
      containerEl.innerHTML = '';
    }

    function renderPracticeHome() {
      clearStage();
      const selectedWeeks = new Set(D.map((_, i) => i));
      const selectedTypes = new Set(Object.keys(TYPES));

      const card = document.createElement('div');
      card.className = 'dl-studio-card';
      card.innerHTML = `
        <div class="dl-studio-section-head">
          <div>
            <h3 class="dl-studio-h3" dir="ltr">Practice — Custom Quiz, Flashcards &amp; Question Browser</h3>
            <p class="dl-studio-sub">اختار المحاضرات وأنواع الأسئلة وعددها، أو ذاكر بالبطاقات التعليمية، أو راجع أخطاءك السابقة، أو ابحث في كل الـ ${allPool.length} سؤال.</p>
          </div>
          <span class="subject-progress-pill" id="dlStdPoolBadge" dir="ltr">${allPool.length} questions</span>
        </div>

        <div class="dl-studio-form-row">
          <label class="dl-studio-field-label" for="dlStdNameInput">اسم الطالب (اختياري لسجل الدرجات)</label>
          <input id="dlStdNameInput" class="dl-studio-input" type="text" maxlength="60" placeholder="Student name" value="${esc(savedName)}" dir="auto" />
        </div>

        <div class="dl-studio-group">
          <div class="dl-studio-group-head">
            <strong>المحاضرات (Weeks 1 – 6)</strong>
            <div class="dl-studio-mini-actions">
              <button class="chip-btn" type="button" data-week-toggle="all">تحديد الكل</button>
              <button class="chip-btn" type="button" data-week-toggle="none">إلغاء الكل</button>
            </div>
          </div>
          <div class="dl-studio-check-grid" dir="ltr">
            ${D.map((wObj, i) => `
              <label class="dl-studio-check-chip">
                <input type="checkbox" class="dl-std-week-chk" value="${i}" checked />
                <span>${esc(wObj.t)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="dl-studio-group">
          <div class="dl-studio-group-head">
            <strong>أنواع الأسئلة</strong>
          </div>
          <div class="dl-studio-check-grid">
            ${Object.entries(TYPES).map(([k, label]) => `
              <label class="dl-studio-check-chip">
                <input type="checkbox" class="dl-std-type-chk" value="${k}" checked />
                <span>${esc(TYPES_AR[k] || label)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="dl-studio-options-row">
          <label class="dl-studio-select-wrap">
            <span>عدد الأسئلة:</span>
            <select id="dlStdCountSelect" class="dl-studio-select">
              <option value="10">10</option>
              <option value="20" selected>20</option>
              <option value="40">40</option>
              <option value="60">60</option>
              <option value="999">All (الكل)</option>
            </select>
          </label>
          <label class="dl-studio-exam-chk">
            <input type="checkbox" id="dlStdExamModeChk" />
            <span><strong>Exam mode:</strong> مؤقت (دقيقة لكل سؤال)، اختياري وصح وغلط فقط، والنتيجة والإجابات في النهاية</span>
          </label>
        </div>

        <div id="dlStdPoolMsg" class="dl-studio-pool-msg" dir="ltr">${allPool.length} questions in the bank</div>

        <div class="dl-studio-action-bar">
          <button id="dlStdStartQuizBtn" class="btn-primary btn-dl" type="button">▶ Start quiz · ابدأ التدريب</button>
          <button id="dlStdFlashcardsBtn" class="btn-outline" type="button">🃏 Flashcards · بطاقات مراجعة</button>
          <button id="dlStdMistakesBtn" class="btn-outline" type="button">🔁 Practise my mistakes (${mistakes.length})</button>
          <button id="dlStdBrowseBtn" class="btn-secondary" type="button">🔍 Browse &amp; search · تصفح وبحث</button>
        </div>
      `;

      const histCard = document.createElement('div');
      histCard.className = 'dl-studio-card';
      histCard.innerHTML = `
        <div class="dl-studio-section-head">
          <div>
            <h4 class="dl-studio-h4">سجل درجاتك على هذا الجهاز (Score history)</h4>
          </div>
          ${history.length ? '<button id="dlStdClearHistBtn" class="btn-sm btn-outline" type="button">🗑 مسح السجل</button>' : ''}
        </div>
        ${
          history.length
            ? `<div class="dl-studio-hist-list">${history
                .slice()
                .reverse()
                .map(
                  (h) => `
                  <div class="dl-studio-hist-row">
                    <div>
                      <strong>${esc(h.n)}</strong>
                      ${h.mode ? `<span class="dl-studio-mode-tag">${esc(h.mode)}</span>` : ''}
                      <div class="dl-studio-hist-date" dir="ltr">${esc(h.d)}</div>
                    </div>
                    <div class="dl-studio-hist-scores" dir="ltr">
                      <span>Auto: <strong>${esc(h.a)}</strong></span>
                      <span>Written: <strong>${esc(h.s)}</strong></span>
                    </div>
                  </div>
                `
                )
                .join('')}</div>`
            : '<p class="dl-studio-empty">لا توجد محاولات مسجلة بعد — ابدأ أول تدريب وستُحفظ درجاتك هنا تلقائياً.</p>'
        }
      `;

      containerEl.appendChild(card);
      containerEl.appendChild(histCard);

      const poolBadge = card.querySelector('#dlStdPoolBadge');
      const poolMsg = card.querySelector('#dlStdPoolMsg');
      const countSel = card.querySelector('#dlStdCountSelect');
      const examChk = card.querySelector('#dlStdExamModeChk');

      function getFilteredPool() {
        const wSet = [...card.querySelectorAll('.dl-std-week-chk:checked')].map((el) => Number(el.value));
        const kSet = [...card.querySelectorAll('.dl-std-type-chk:checked')].map((el) => el.value);
        return allPool.filter((z) => wSet.includes(z.w) && kSet.includes(z.k));
      }

      function refreshPoolCount() {
        const examOnly = Boolean(examChk && examChk.checked);
        const list = getFilteredPool().filter((z) => !examOnly || z.k === 'm' || z.k === 'f');
        if (poolBadge) poolBadge.textContent = `${list.length} questions`;
        if (poolMsg) {
          poolMsg.textContent = examOnly
            ? `${list.length} auto-marked questions match (Exam mode: MCQ + True/False only)`
            : `${list.length} questions match your selection (out of ${allPool.length} total)`;
        }
      }

      card.querySelectorAll('.dl-std-week-chk, .dl-std-type-chk').forEach((chk) => {
        chk.addEventListener('change', refreshPoolCount);
      });
      if (examChk) examChk.addEventListener('change', refreshPoolCount);

      card.querySelectorAll('[data-week-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const checkAll = btn.dataset.weekToggle === 'all';
          card.querySelectorAll('.dl-std-week-chk').forEach((chk) => {
            chk.checked = checkAll;
          });
          refreshPoolCount();
        });
      });

      card.querySelector('#dlStdStartQuizBtn').addEventListener('click', () => {
        const examOnly = Boolean(examChk && examChk.checked);
        const list = getFilteredPool().filter((z) => !examOnly || z.k === 'm' || z.k === 'f');
        if (!list.length) {
          poolMsg.textContent = 'No questions match your selection — اختر محاضرة ونوع سؤال واحد على الأقل.';
          return;
        }
        const limit = Number(countSel ? countSel.value : 20);
        runQuiz(shuffle(list).slice(0, limit), getStudentName(), examOnly, 'Practice');
      });

      card.querySelector('#dlStdFlashcardsBtn').addEventListener('click', () => {
        const list = getFilteredPool();
        if (!list.length) {
          poolMsg.textContent = 'No questions match your selection.';
          return;
        }
        runFlashcards(shuffle(list));
      });

      card.querySelector('#dlStdMistakesBtn').addEventListener('click', () => {
        const list = allPool.filter((z) => mistakes.includes(z.r[0]));
        if (!list.length) {
          poolMsg.textContent = 'لا توجد أخطاء مسجلة للمراجعة حالياً!';
          return;
        }
        runQuiz(shuffle(list), getStudentName(), false, 'Mistakes');
      });

      card.querySelector('#dlStdBrowseBtn').addEventListener('click', () => {
        const list = getFilteredPool();
        if (!list.length) {
          poolMsg.textContent = 'No questions match your selection.';
          return;
        }
        runBrowse(list);
      });

      const clearBtn = histCard.querySelector('#dlStdClearHistBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (clearBtn.dataset.confirm === '1') {
            history = [];
            saveJson(STORE_HIST, history);
            renderPracticeHome();
          } else {
            clearBtn.dataset.confirm = '1';
            clearBtn.textContent = 'اضغط مرة أخرى للتأكيد';
          }
        });
      }
    }

    function runBrowse(pool) {
      clearStage();
      const wrap = document.createElement('div');
      wrap.className = 'dl-studio-card';
      wrap.innerHTML = `
        <div class="dl-studio-top-bar">
          <button class="btn-sm btn-secondary" id="dlBrowseBackBtn" type="button">→ العودة لإعدادات Practice</button>
          <span class="dl-studio-meta-pill" dir="ltr">${pool.length} questions</span>
        </div>
        <input id="dlBrowseSearch" class="dl-studio-input" type="search" placeholder="Search questions or answers... ابحث في الأسئلة والإجابات" dir="auto" />
        <div id="dlBrowseList" class="dl-studio-browse-list"></div>
      `;
      containerEl.appendChild(wrap);

      wrap.querySelector('#dlBrowseBackBtn').addEventListener('click', renderPracticeHome);
      const searchInp = wrap.querySelector('#dlBrowseSearch');
      const listEl = wrap.querySelector('#dlBrowseList');

      function draw() {
        const term = (searchInp.value || '').trim().toLowerCase();
        const html = D.map((wObj, i) => {
          const items = pool.filter(
            (z) => z.w === i && (z.r[0] + ' ' + answerText(z)).toLowerCase().includes(term)
          );
          if (!items.length) return '';
          return `
            <section class="dl-studio-browse-week">
              <h4 dir="ltr">${esc(wObj.t)} <span>(${items.length})</span></h4>
              <p class="dl-studio-week-sum" dir="ltr">${esc(wObj.s)}</p>
              <div class="dl-studio-acc-list" dir="ltr">
                ${items
                  .map(
                    (z) => `
                  <details class="dl-studio-acc">
                    <summary><span class="dl-studio-type-chip">${esc(TYPES[z.k])}</span> ${esc(z.r[0])}</summary>
                    <p>${esc(answerText(z))}</p>
                  </details>
                `
                  )
                  .join('')}
              </div>
            </section>
          `;
        })
          .filter(Boolean)
          .join('');
        listEl.innerHTML = html || '<p class="dl-studio-empty">No matches. Try another word.</p>';
      }

      searchInp.addEventListener('input', draw);
      draw();
    }

    function runFlashcards(deck) {
      let idx = 0;

      function show() {
        clearStage();
        const z = deck[idx];
        const card = document.createElement('div');
        card.className = 'dl-studio-card dl-studio-flashcard';
        card.innerHTML = `
          <div class="dl-studio-top-bar">
            <button class="btn-sm btn-secondary" id="dlFcBackBtn" type="button">→ العودة لإعدادات Practice</button>
            <span class="dl-studio-meta-pill" dir="ltr">Card ${idx + 1} of ${deck.length} · ${esc(D[z.w].t)} · ${esc(TYPES[z.k])}</span>
          </div>
          <div class="dl-studio-progress"><div class="dl-studio-progress-fill" style="width:${Math.round(((idx + 1) / deck.length) * 100)}%"></div></div>
          <div class="dl-studio-q-text" dir="ltr">${esc(z.r[0])}</div>
          <div id="dlFcAnsBox" class="dl-studio-fc-answer hidden" dir="ltr">
            <span class="dl-studio-ans-label">Answer</span>
            <p>${esc(answerText(z))}</p>
          </div>
          <div class="dl-studio-action-bar">
            <button id="dlFcShowBtn" class="btn-primary btn-dl" type="button">👁 Show answer · إظهار الإجابة</button>
            <button id="dlFcPrevBtn" class="btn-secondary" type="button">→ البطاقة السابقة</button>
            <button id="dlFcNextBtn" class="btn-outline" type="button">Next card · التالية ←</button>
          </div>
        `;
        containerEl.appendChild(card);

        card.querySelector('#dlFcBackBtn').addEventListener('click', renderPracticeHome);
        const showBtn = card.querySelector('#dlFcShowBtn');
        const ansBox = card.querySelector('#dlFcAnsBox');
        showBtn.addEventListener('click', () => {
          showBtn.classList.add('hidden');
          ansBox.classList.remove('hidden');
        });
        card.querySelector('#dlFcPrevBtn').addEventListener('click', () => {
          idx = (idx - 1 + deck.length) % deck.length;
          show();
        });
        card.querySelector('#dlFcNextBtn').addEventListener('click', () => {
          idx = (idx + 1) % deck.length;
          show();
        });
      }

      show();
    }

    function runQuiz(questions, studentName, timedExam, runLabel) {
      let i = 0;
      let secsLeft = questions.length * 60;
      const results = [];
      streak = 0;

      function formatClock(totalSec) {
        const s = Math.max(0, totalSec);
        return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      }

      function updateTimerEl() {
        const el = containerEl.querySelector('#dlStdTimer');
        if (el) el.textContent = `⏱ Time left ${formatClock(secsLeft)}`;
      }

      function finishQuiz() {
        clearStage();
        let autoCorrect = 0;
        let autoTotal = 0;
        let writtenCorrect = 0;
        let writtenTotal = 0;
        const byWeek = {};

        questions.forEach((z, j) => {
          const isAuto = z.k === 'm' || z.k === 'f';
          const ok = results[j] === true;
          if (!timedExam && results[j] === undefined) return;
          if (isAuto) {
            autoTotal++;
            if (ok) autoCorrect++;
          } else {
            writtenTotal++;
            if (ok) writtenCorrect++;
          }
          if (!byWeek[z.w]) byWeek[z.w] = [0, 0];
          if (ok) byWeek[z.w][0]++;
          byWeek[z.w][1]++;
          mistakes = mistakes.filter((prompt) => prompt !== z.r[0]);
          if (!ok) mistakes.push(z.r[0]);
        });

        saveJson(STORE_MISTAKES, mistakes);

        const autoStr = autoTotal ? `${autoCorrect}/${autoTotal} (${Math.round((100 * autoCorrect) / autoTotal)}%)` : '—';
        const writtenStr = writtenTotal ? `${writtenCorrect}/${writtenTotal}` : '—';
        history.push({
          n: studentName,
          d: new Date().toLocaleString('en-GB'),
          a: autoStr,
          s: writtenStr,
          mode: runLabel
        });
        saveJson(STORE_HIST, history);

        const weekLines = Object.entries(byWeek)
          .sort((a, b) => Number(a[0]) - Number(b[0]))
          .map(([wIdx, pair]) => `${D[Number(wIdx)].t}: ${pair[0]}/${pair[1]}`);

        const missed = questions
          .map((z, j) => ({ z, j }))
          .filter(({ j }) => results[j] !== true && (timedExam || results[j] === false));

        const resCard = document.createElement('div');
        resCard.className = 'dl-studio-card';
        resCard.innerHTML = `
          <div class="dl-studio-section-head">
            <div>
              <h3 class="dl-studio-h3" dir="ltr">${esc(studentName)}, your result (${esc(runLabel)})</h3>
              <p class="dl-studio-sub">تم حفظ النتيجة تلقائياً في السجل وإضافة أي أخطاء لقائمة أخطائك للمراجعة.</p>
            </div>
          </div>

          <div class="dl-studio-result-kpis" dir="ltr">
            <div class="dl-studio-kpi">
              <span>Auto-marked</span>
              <strong>${esc(autoStr)}</strong>
            </div>
            <div class="dl-studio-kpi">
              <span>Written, self-marked</span>
              <strong>${esc(writtenStr)}</strong>
            </div>
            <div class="dl-studio-kpi">
              <span>Missed to review</span>
              <strong>${missed.length}</strong>
            </div>
          </div>

          <div class="dl-studio-week-breakdown" dir="ltr">
            ${weekLines.map((line) => `<div class="dl-studio-week-line">${esc(line)}</div>`).join('')}
          </div>

          <div class="dl-studio-action-bar">
            <button id="dlResCopyBtn" class="btn-outline" type="button">📋 Copy result · نسخ النتيجة</button>
            ${
              isMock
                ? '<button id="dlResRetakeBtn" class="btn-primary btn-dl" type="button">↻ إعادة Mock Exam (42 سؤال)</button>'
                : '<button id="dlResHomeBtn" class="btn-primary btn-dl" type="button">→ العودة لإعدادات Practice</button>'
            }
            <button id="dlResHubBtn" class="btn-secondary" type="button">⇄ شاشة اختيار Deep Learning</button>
          </div>
        `;
        containerEl.appendChild(resCard);

        resCard.querySelector('#dlResCopyBtn').addEventListener('click', (e) => {
          const btn = e.currentTarget;
          const copyText = [studentName, `${runLabel}`, `Auto: ${autoStr}`, `Written: ${writtenStr}`, ...weekLines].join('\n');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(copyText).then(
              () => { btn.textContent = '✓ Result copied'; },
              () => { btn.textContent = 'Copy failed'; }
            );
          }
        });

        const retakeBtn = resCard.querySelector('#dlResRetakeBtn');
        if (retakeBtn) retakeBtn.addEventListener('click', () => runQuiz(MK.slice(), getStudentName(), false, 'Mock Exam'));

        const backHomeBtn = resCard.querySelector('#dlResHomeBtn');
        if (backHomeBtn) backHomeBtn.addEventListener('click', renderPracticeHome);

        resCard.querySelector('#dlResHubBtn').addEventListener('click', onBackHub);

        if (missed.length) {
          const missCard = document.createElement('div');
          missCard.className = 'dl-studio-card';
          missCard.innerHTML = `
            <h4 class="dl-studio-h4">الأسئلة التي أخطأت فيها مع الإجابة الصحيحة (${missed.length})</h4>
            <div class="dl-studio-missed-list" dir="ltr">
              ${missed
                .map(
                  ({ z }) => `
                <div class="dl-studio-missed-item">
                  <div class="dl-studio-missed-meta">${esc(D[z.w].t)} · ${esc(TYPES[z.k])}</div>
                  <div class="dl-studio-missed-q">${esc(z.r[0])}</div>
                  <div class="dl-studio-missed-a">✓ ${esc(answerText(z))}</div>
                </div>
              `
                )
                .join('')}
            </div>
          `;
          containerEl.appendChild(missCard);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function renderQuestion() {
        if (i >= questions.length) {
          finishQuiz();
          return;
        }
        containerEl.innerHTML = '';
        const z = questions[i];
        const r = z.r;
        const pct = Math.round(((i + 1) / questions.length) * 100);

        const card = document.createElement('div');
        card.className = 'dl-studio-card dl-studio-q-card';
        card.innerHTML = `
          <div class="dl-studio-top-bar">
            <div class="dl-studio-top-left">
              ${
                isMock
                  ? '<button id="dlQuizStopBtn" class="btn-sm btn-secondary" type="button">⇄ شاشة اختيار Deep Learning</button>'
                  : '<button id="dlQuizStopBtn" class="btn-sm btn-secondary" type="button">■ إيقاف والعودة لـ Practice</button>'
              }
              ${
                isMock
                  ? '<button id="dlQuizRestartMockBtn" class="btn-sm btn-outline" type="button">↻ ابدأ من الأول</button>'
                  : ''
              }
            </div>
            <div class="dl-studio-top-right" dir="ltr">
              ${timedExam ? `<span id="dlStdTimer" class="dl-studio-timer-pill">⏱ Time left ${formatClock(secsLeft)}</span>` : ''}
              <span class="dl-studio-meta-pill">${i + 1} of ${questions.length} · ${esc(D[z.w].t)} · ${esc(TYPES[z.k])}</span>
            </div>
          </div>
          <div class="dl-studio-progress"><div class="dl-studio-progress-fill" style="width:${pct}%"></div></div>
          <div class="dl-studio-q-text" dir="ltr">${esc(r[0])}</div>
          <div id="dlQuizInteractive" class="dl-studio-interactive" dir="ltr"></div>
        `;
        containerEl.appendChild(card);

        card.querySelector('#dlQuizStopBtn').addEventListener('click', () => {
          teardownActiveRuntime();
          if (isMock) onBackHub();
          else renderPracticeHome();
        });

        const restartBtn = card.querySelector('#dlQuizRestartMockBtn');
        if (restartBtn) {
          restartBtn.addEventListener('click', () => {
            teardownActiveRuntime();
            runQuiz(MK.slice(), getStudentName(), false, 'Mock Exam');
          });
        }

        const inter = card.querySelector('#dlQuizInteractive');

        function appendNextBtn() {
          const nextRow = document.createElement('div');
          nextRow.className = 'dl-studio-next-row';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn-primary btn-dl dl-std-next-btn';
          btn.textContent = i + 1 === questions.length ? 'See result · عرض النتيجة ←' : 'Next question · السؤال التالي ←';
          btn.addEventListener('click', () => {
            i++;
            renderQuestion();
          });
          nextRow.appendChild(btn);
          inter.appendChild(nextRow);
        }

        if (z.k === 'm' || z.k === 'f') {
          const correctOpt = z.k === 'm' ? r[1] : r[1] === 'T' ? 'True' : 'False';
          const optsList = z.k === 'm' ? shuffle(r.slice(1)) : ['True', 'False'];
          const letters = ['A', 'B', 'C', 'D'];
          const optBtns = [];

          const listWrap = document.createElement('div');
          listWrap.className = 'dl-studio-opts';
          inter.appendChild(listWrap);

          optsList.forEach((optText, optIdx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'dl-studio-opt-btn';
            b.innerHTML = `<span class="dl-studio-opt-key">${z.k === 'f' ? (optText === 'True' ? 'T' : 'F') : letters[optIdx] || optIdx + 1}</span><span class="dl-studio-opt-txt">${esc(optText)}</span>`;
            b.addEventListener('click', () => {
              const isOk = optText === correctOpt;
              results[i] = isOk;
              if (typeof window.trackAnalyticsEvent === 'function') {
                window.trackAnalyticsEvent('mcq_answer', {
                  subject: 'dl',
                  lectureNum: String(z.w + 1),
                  lectureLabel: `${runLabel} · ${D[z.w].t}`,
                  section: isMock ? 'mock' : 'practice',
                  itemKey: `dl-${isMock ? 'mock' : 'prac'}-${i + 1}`,
                  itemLabel: r[0].slice(0, 90),
                  isCorrect: isOk
                });
              }
              if (timedExam) {
                i++;
                renderQuestion();
                return;
              }
              optBtns.forEach((ob) => {
                ob.disabled = true;
                if (ob.dataset.optVal === correctOpt) ob.classList.add('is-ok');
              });
              if (!isOk) b.classList.add('is-no');
              streak = isOk ? streak + 1 : 0;
              showStreakToast(isOk ? `✓ Correct! Streak: ${streak}` : '✕ Not quite. Keep going', isOk);
              if (z.k === 'f' && r[2]) {
                const note = document.createElement('div');
                note.className = 'dl-studio-rationale';
                note.textContent = r[2];
                inter.appendChild(note);
              }
              appendNextBtn();
            });
            b.dataset.optVal = optText;
            optBtns.push(b);
            listWrap.appendChild(b);
          });
        } else {
          const ta = document.createElement('textarea');
          ta.className = 'dl-studio-textarea';
          ta.rows = 4;
          ta.placeholder = 'Write your answer here... (اكتب إجابتك هنا للمقارنة مع الحل النموذجي)';
          inter.appendChild(ta);

          const showAnsBtn = document.createElement('button');
          showAnsBtn.type = 'button';
          showAnsBtn.className = 'btn-primary btn-dl';
          showAnsBtn.textContent = '👁 Show model answer · إظهار الإجابة النموذجية';
          showAnsBtn.addEventListener('click', () => {
            showAnsBtn.remove();
            const ansBox = document.createElement('div');
            ansBox.className = 'dl-studio-model-answer';
            ansBox.innerHTML = `<strong>Model answer:</strong> <p>${esc(r[1])}</p>`;
            inter.appendChild(ansBox);

            const gradeRow = document.createElement('div');
            gradeRow.className = 'dl-studio-action-bar';
            const rightBtn = document.createElement('button');
            rightBtn.type = 'button';
            rightBtn.className = 'btn-outline dl-grade-ok';
            rightBtn.textContent = '✓ I got it right · إجابتي صح';
            const missBtn = document.createElement('button');
            missBtn.type = 'button';
            missBtn.className = 'btn-outline dl-grade-no';
            missBtn.textContent = '✕ I missed it · أخطأت';

            function recordSelfGrade(ok) {
              results[i] = ok;
              rightBtn.remove();
              missBtn.remove();
              const badge = document.createElement('div');
              badge.className = `dl-studio-self-badge ${ok ? 'is-ok' : 'is-no'}`;
              badge.textContent = ok ? '✓ Marked as correct' : '✕ Marked as missed (added to My mistakes)';
              gradeRow.appendChild(badge);
              appendNextBtn();
            }

            rightBtn.addEventListener('click', () => recordSelfGrade(true));
            missBtn.addEventListener('click', () => recordSelfGrade(false));
            gradeRow.appendChild(rightBtn);
            gradeRow.appendChild(missBtn);
            inter.appendChild(gradeRow);
          });
          inter.appendChild(showAnsBtn);
        }
      }

      activeKeyHandler = (e) => {
        if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
        if (containerEl.offsetParent === null) return;
        if (/^[1-4]$/.test(e.key)) {
          const btn = containerEl.querySelectorAll('.dl-studio-opt-btn:not(:disabled)')[Number(e.key) - 1];
          if (btn) btn.click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          const nextBtn = containerEl.querySelector('.dl-std-next-btn');
          if (nextBtn) {
            e.preventDefault();
            nextBtn.click();
          }
        }
      };
      document.addEventListener('keydown', activeKeyHandler);

      renderQuestion();
      if (timedExam) {
        activeTimer = setInterval(() => {
          secsLeft--;
          updateTimerEl();
          if (secsLeft <= 0) finishQuiz();
        }, 1000);
      }
    }

    if (isMock) {
      runQuiz(MK.slice(), getStudentName(), false, 'Mock Exam');
    } else {
      renderPracticeHome();
    }

    return {
      destroy: teardownActiveRuntime,
      switchToOther: onSwitchMode
    };
  }

  window.DL_PRACTICE_MOCK_DATA = {
    weeks: D,
    mockQuestions: MK,
    types: TYPES,
    totalPractice: getAllQuestions().length,
    totalMock: MK.length
  };
  window.mountDlStudioScreen = mountDlStudioScreen;
  window.unmountDlStudioScreen = teardownActiveRuntime;
})();
