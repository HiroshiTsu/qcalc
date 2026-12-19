# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,123、ページの関数の一番上の関数 1,490、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 |
|---|---|---|---|
| draw3d | 21510 | 782 | 3D plot |
| openStatsTool | 28707 | 681 | statistics (1.12.0, C4) |
| openNotesTool | 27848 | 643 | statistics (1.12.0, C4) |
| openShapes | 22883 | 512 | shapes: area, length, volume |
| modelOverlay | 21254 | 251 | 3D plot |
| commitWork | 4684 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |
| simpleTool | 25841 | 210 | everyday calculations (1.12.0, C1) |
| openSections | 24275 | 208 | volume from measured values (1.11.0) |
| curveSolidShape | 15110 | 204 | solids of revolution (2D graph, 1.11.0) |
| openSettings | 31905 | 198 | settings |
| liquidPaint | 20340 | 195 | 3D plot |
| openWhole | 8110 | 189 | next steps and details (1.15.0) |
| openProfileTool | 23502 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) |
| openPhysicsTool | 30348 | 185 | tools |
| surfacePaint | 19334 | 177 | 3D plot |
| openPlot | 12361 | 174 | sliders (1.15.0) |
| build3d | 17673 | 174 | 3D plot |
| computeCurveSolid | 15333 | 163 | solids of revolution (2D graph, 1.11.0) |
| compute3d | 18430 | 161 | 3D plot |
| liquidMesh | 20132 | 161 | 3D plot |
| openConverter | 29388 | 157 | statistics (1.12.0, C4) |
| notePasteRead | 27453 | 155 | statistics (1.12.0, C4) |
| openDefs | 24552 | 148 | user definitions |
| PHYS | 30106 | 144 | tools |
| buildVolume3d | 15896 | 141 | volume (3D graph) |
| buildRevolution | 14857 | 139 | solids of revolution (2D graph, 1.11.0) |
| revShells | 14613 | 137 | solids of revolution (2D graph, 1.11.0) |
| setupPlotGestures | 12988 | 134 | sliders (1.15.0) |
| gl3dPaint | 19806 | 133 | 3D plot |
| casTry | 4152 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10369 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1294 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2242 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26068 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1193 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9841 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1301 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1748 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1983 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24726 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7278 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2207 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24832 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27726 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1298 | 43 | 2 | keepLine, releaseKept |
| histSel | 1274 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1303 | 7 | 2 | liveCell, liveCellOff |
| page | 1583 | 7 | 2 | setPage, settingsChanged |
| sugData | 11254 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33751 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1274 | 4 | 2 | closeNews, showNews |
| fromBand | 1304 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 441 | 3 | 2 | ansAgain, ansBack |
| committing | 4661 | 3 | 2 | commit, commitWork |
| skinTip | 33816 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1274 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1303 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1374 | 2 | 2 | autoFold, foldKeys |
| stopping | 4661 | 2 | 2 | commit, commitWork |
| refitT | 562 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 624 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1274 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1302 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4661 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10700 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11254 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11254 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32683 | 1 | 2 | clearHistImport, importHistory |
| S | 594 | 79 | 1 | openSettings |
| NF | 664 | 46 | 1 | applyNumFmt |
| commaMode | 664 | 36 | 1 | applyNumFmt |
| engineReady | 2755 | 11 | 1 | startEngine |
| ansNos | 1209 | 8 | 1 | setAnsNos |
| PRO | 810 | 6 | 1 | proChanged |
| keysFolded | 1792 | 6 | 1 | foldKeys |
| dualKeys | 1748 | 5 | 1 | applyDualKeys |
| histTouching | 1317 | 4 | 1 | histTouchEnd |
| rpnKeys | 1701 | 4 | 1 | buildKeypad |
| digitsSeen | 25362 | 4 | 1 | digitsMark |
| histReveal | 1307 | 3 | 1 | revealHistLine |
| pinch | 1434 | 3 | 1 | bindPinch |
| olderJob | 7278 | 3 | 1 | renderHistory |
| engineName | 32202 | 3 | 1 | startEngine |
| toastTimer | 282 | 2 | 1 | toast |
| ansFromPage | 451 | 2 | 1 | setAnsFromPage |
| memory | 1276 | 2 | 1 | memOp |
| liveRes | 1302 | 2 | 1 | showPreview |
| progEl | 1920 | 2 | 1 | progBand |
| previewTimer | 2755 | 2 | 1 | exprChanged |
| busyTimer | 4661 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| tr | 267 | 1 | — |
| trf | 270 | 1 | — |
| debounce | 275 | 1 | — |
| vibrate | 276 | 1 | — |
| own | 280 | 1 | — |
| toast | 285 | 10 | toastTimer |
| heldNote | 298 | 5 | heldTimer |
| hideToast | 303 | 4 | — |
| copyText | 309 | 4 | — |
| openUrl | 313 | 4 | — |
| manualLang | 327 | 1 | — |
| manualUrl | 328 | 1 | — |
| manualPdf | 329 | 1 | — |
| loadManual | 330 | 11 | — |
| openManualWeb | 342 | 4 | — |
| openManual | 347 | 13 | — |
| renderManual | 360 | 32 | — |
| manualGo | 392 | 6 | — |

### bridge

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| setAnsFromPage | 457 | 1 | ansFromPage |

### settings

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| textMax | 540 | 1 | — |
| clampText | 541 | 1 | — |
| textFactor | 542 | 1 | — |
| textScale | 543 | 1 | — |
| histScale | 544 | 1 | — |
| wrapMode | 552 | 1 | — |
| wrapChars | 553 | 1 | — |
| applyWrap | 554 | 5 | — |
| applyTextSize | 563 | 16 | fitScales, refitT |
| refitLines | 579 | 5 | refitT |
| setTextFactor | 586 | 8 | — |
| saveSettings | 625 | 7 | lastSaved |

### number format

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| deviceLocale | 646 | 4 | — |
| localeFormat | 653 | 11 | — |
| groupLike | 671 | 14 | — |
| applyNumFmt | 686 | 5 | NF, commaMode |
| mapSeps | 705 | 13 | — |
| isDigit | 718 | 1 | — |
| ungroupDots | 724 | 4 | — |
| toInternal | 728 | 10 | — |
| toDisplay | 739 | 8 | — |
| mathSource | 750 | 13 | — |
| commaMath | 764 | 17 | — |
| decSign | 782 | 1 | — |
| formatProblem | 784 | 14 | — |

### Pro

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| readPro | 811 | 8 | — |
| proOffered | 819 | 1 | — |
| hasPro | 820 | 1 | — |
| proGate | 891 | 6 | — |
| maxPrecision | 897 | 1 | — |
| try3dLeft | 907 | 4 | — |
| can3d | 911 | 1 | — |
| TRY3D_LINE | 913 | 1 | — |
| may3d | 915 | 1 | — |
| open3dOk | 917 | 6 | — |
| startTry3d | 923 | 6 | — |
| endTry3d | 930 | 7 | — |
| showTry3d | 937 | 1 | — |
| trycadLeft | 942 | 1 | — |
| trycadMark | 946 | 1 | — |
| trycadWasOn | 947 | 1 | — |
| cadOk | 948 | 12 | — |
| endTrycad | 960 | 6 | — |
| left3d | 968 | 6 | — |
| reviewApi | 998 | 4 | — |
| reviewRec | 1002 | 1 | — |
| installTime | 1010 | 6 | — |
| reviewWhy | 1017 | 17 | — |
| reviewMoment | 1035 | 6 | — |
| askReview | 1041 | 6 | — |
| reviewNote | 1047 | 1 | — |
| noteUse | 1053 | 5 | — |
| countGoodAnswer | 1058 | 8 | — |
| reviewDone | 1067 | 7 | — |
| decimalsOnly | 1081 | 1 | — |
| optsFor | 1082 | 4 | — |
| addNotes | 1089 | 4 | — |
| exactBeside | 1096 | 4 | — |
| plainerForms | 1100 | 16 | — |
| engineOpts | 1116 | 7 | — |
| timeLimit | 1126 | 3 | — |

### history

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fitHistory | 1146 | 14 | — |
| histLineCheck | 1181 | 1 | — |
| numberLines | 1194 | 6 | histNo |
| ansSkip | 1208 | 1 | — |
| setAnsNos | 1217 | 4 | ansNos |
| ansOf | 1223 | 13 | — |
| ansFollowHistory | 1238 | 12 | — |
| ansNowIndex | 1251 | 6 | — |
| saveHistoryNow | 1264 | 1 | — |
| trimHistory | 1267 | 6 | — |
| clip | 1279 | 1 | — |

### elements

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stickEnd | 1328 | 6 | histStickT |
| histToEnd | 1334 | 1 | — |
| histUser | 1335 | 1 | — |
| pinHistHere | 1336 | 1 | histPinned |
| markHistScrolled | 1362 | 4 | histScrolled |
| autoFold | 1377 | 10 | autoFolded |
| keysBackAtEnd | 1388 | 5 | histPinned, histStickTill, histStickY |
| histTouchEnd | 1410 | 1 | histDragged, histFlingTill, histTouching, histUserTill |
| keepHistEnd | 1416 | 5 | — |
| pinchBusy | 1435 | 1 | — |
| pinchApply | 1438 | 9 | — |
| freezeLong | 1451 | 9 | — |
| thawLong | 1460 | 1 | — |
| bindPinch | 1461 | 26 | pinch, pinchDone, pinchTipTimer |
| varText | 1569 | 1 | — |
| makeKey | 1608 | 43 | — |
| bindPress | 1654 | 26 | — |
| openVarPop | 1683 | 14 | — |
| closeVarPop | 1697 | 1 | — |
| buildKeypad | 1702 | 41 | naturalRow, rpnKeys |
| applyDualKeys | 1750 | 17 | dualKeys, page2 |
| compactKeys | 1773 | 1 | — |
| applyCompactKeys | 1774 | 12 | — |
| foldKeys | 1793 | 16 | autoFolded, keysFolded |
| bindKeySwipes | 1809 | 35 | — |
| setPage | 1844 | 13 | page, page2 |
| renderPage | 1857 | 13 | — |
| updateToolbar | 1870 | 9 | — |
| progOn | 1890 | 1 | — |
| progDigitOk | 1891 | 4 | — |
| progType | 1896 | 7 | — |
| progInt | 1904 | 5 | — |
| progParts | 1909 | 11 | — |
| progBand | 1921 | 10 | progEl |
| progSave | 1931 | 1 | — |
| rpnClean | 1947 | 9 | — |
| rpnItem | 1957 | 8 | — |
| rpnLine | 1966 | 1 | — |
| rpnFill | 1968 | 6 | — |
| rpnRenumber | 1975 | 7 | — |
| rpnAllowed | 1982 | 1 | — |
| rpnSave | 1984 | 1 | — |
| rpnSnap | 1985 | 1 | — |
| rpnKey | 1989 | 7 | — |
| rpnArg | 1999 | 14 | — |
| rpnWork | 2016 | 8 | commitUnc |
| histEditing | 2026 | 1 | — |
| rpnTake | 2027 | 15 | — |
| rpnOp | 2042 | 25 | rpnBusy |
| rpnEnter | 2067 | 11 | rpnBusy |
| rpnSwap | 2078 | 11 | rpnBusy |
| rpnDrop | 2089 | 6 | — |
| rpnUndo | 2095 | 7 | — |
| rpnShown | 2106 | 12 | — |
| rpnPaint | 2119 | 29 | rpnEl |
| openProgKeys | 2150 | 6 | — |
| progRefresh | 2157 | 5 | progLast |
| progPaint | 2162 | 37 | progSeq |
| offerUndo | 2208 | 5 | undoText |
| dropUndo | 2213 | 5 | undoText |
| setExpr | 2231 | 8 | — |
| tgt | 2243 | 1 | — |
| targetChanged | 2244 | 1 | — |
| boxSelected | 2246 | 1 | — |
| insert | 2247 | 32 | — |
| naturalKey | 2284 | 17 | — |
| naturalMove | 2303 | 11 | — |
| mlOn | 2321 | 1 | — |
| mlLoad | 2322 | 10 | — |
| mlSetup | 2333 | 29 | — |
| mlTakeFocus | 2362 | 1 | — |
| mlFromField | 2365 | 12 | — |
| mlChanged | 2378 | 12 | — |
| mlTidy | 2393 | 5 | — |
| mlWords | 2399 | 5 | — |
| mlTeX | 2409 | 15 | — |
| mlInsert | 2425 | 11 | — |
| mlAction | 2437 | 9 | — |
| action | 2446 | 86 | — |
| toggleKeyboard | 2533 | 12 | kbdMinH, kbdW |
| fitText | 2646 | 14 | — |
| autosize | 2660 | 19 | — |
| wrapScroll | 2682 | 7 | — |
| wrapWidth | 2689 | 15 | — |
| revealX | 2704 | 15 | — |
| focusExpr | 2719 | 10 | — |
| normalizeJa | 2733 | 7 | — |
| normalizeExpr | 2740 | 5 | — |
| normalizeField | 2745 | 7 | — |
| noteField | 2762 | 9 | — |
| stepField | 2771 | 13 | — |
| syncTyping | 2786 | 1 | — |
| exprChanged | 2787 | 19 | livePending, previewTimer |
| withoutOpenTo | 2808 | 1 | — |
| updateMathView | 2812 | 29 | — |
| sameAsNotation | 2842 | 8 | — |
| mathMarks | 2853 | 9 | — |
| naturalSource | 2865 | 8 | — |
| revealAt | 2873 | 10 | — |
| revealIn | 2884 | 5 | — |
| inputNotes | 2918 | 72 | — |
| withNotes | 2991 | 10 | — |
| previewFor | 3003 | 26 | — |
| runPreview | 3029 | 32 | previewAgain, previewBusy |
| displayText | 3067 | 16 | — |
| shownText | 3084 | 6 | — |
| displayResult | 3090 | 6 | — |
| copyResultText | 3098 | 5 | — |
| latexOf | 3106 | 31 | — |
| unitsTeX | 3140 | 20 | — |
| ungroupText | 3162 | 6 | — |
| copyDisplayResult | 3168 | 4 | — |
| resultText | 3172 | 4 | — |
| splitMatrices | 3183 | 40 | — |
| supText | 3236 | 1 | — |
| topApprox | 3238 | 13 | — |
| resultLines | 3252 | 7 | — |
| hasUnits | 3260 | 1 | — |
| noEndZeros | 3265 | 7 | — |
| numberNodes | 3275 | 41 | — |
| plainInto | 3317 | 13 | — |
| groupText | 3336 | 14 | — |
| mathWords | 3354 | 62 | mathWordsMade |
| mathInto | 3418 | 8 | — |
| mjLoad | 3432 | 18 | — |
| mjRedraw | 3452 | 37 | mjChain |
| resultLine | 3489 | 7 | — |
| showResult | 3496 | 20 | — |
| fitLines | 3518 | 27 | — |
| mathResult | 3551 | 5 | — |
| isMisplaced | 3686 | 1 | — |
| ignoredNote | 3687 | 6 | — |
| endsOpen | 3694 | 1 | — |
| localMessage | 3695 | 11 | — |
| sayable | 3714 | 1 | — |
| POLE | 3715 | 1 | — |
| UNDEFINED | 3716 | 1 | — |
| typedCall | 3718 | 11 | — |
| TOO_LARGE | 3729 | 1 | — |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| casOn | 3742 | 1 | — |
| casKind | 3743 | 15 | — |
| casRuleForm | 3762 | 11 | — |
| casUnsolved | 3774 | 7 | — |
| casApproxOnly | 3784 | 6 | — |
| casAntiOdd | 3794 | 10 | — |
| casHint | 3806 | 13 | — |
| casLoad | 3822 | 4 | — |
| CAS_FAIL | 3826 | 9 | — |
| casFailText | 3837 | 1 | — |
| casPlain | 3844 | 1 | — |
| casShownPlain | 3845 | 1 | — |
| casPlainReply | 3850 | 6 | — |
| casSame | 3857 | 5 | — |
| casNum | 3878 | 6 | — |
| casClose | 3886 | 5 | — |
| ckVerdict | 3891 | 1 | — |
| listOf | 3892 | 1 | — |
| casCheck | 3893 | 107 | — |
| casBoolNum | 4001 | 5 | — |
| casDefinite | 4011 | 46 | — |
| casPoleFail | 4063 | 28 | — |
| casSidesFail | 4095 | 23 | — |
| topSplit | 4119 | 9 | — |
| casAngled | 4134 | 1 | — |
| giacPairExact | 4140 | 12 | — |
| casTry | 4152 | 130 | casUsed |
| withGiac | 4287 | 19 | — |
| undoneMessage | 4306 | 63 | — |
| topArgs | 4370 | 10 | — |
| engineForm | 4384 | 75 | — |
| exactAgain | 4470 | 11 | — |
| fixIntegral | 4481 | 31 | — |
| QUANTITY | 4518 | 15 | — |
| quantityName | 4533 | 1 | — |
| dimText | 4535 | 12 | — |
| mismatchNote | 4547 | 4 | — |
| showUnitLine | 4552 | 25 | — |
| showPreview | 4585 | 8 | livePending, liveRes |
| squashExpr | 4597 | 1 | — |
| sameAsTyped | 4598 | 1 | — |
| showPreviewIn | 4599 | 32 | — |
| inchHint | 4634 | 7 | — |
| inchNote | 4641 | 11 | — |
| cutMessage | 4653 | 6 | — |
| commit | 4672 | 12 | committing, stopping |
| commitWork | 4684 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping |
| keptOpts | 4932 | 1 | — |
| keptStale | 4933 | 1 | — |
| keptGoesOn | 4935 | 1 | — |
| flashRecorded | 4939 | 7 | flashTimer |
| keepLine | 4946 | 40 | kept, sugSeq, tapMarks |
| keptFit | 4990 | 19 | — |
| releaseKept | 5011 | 31 | kept |
| keptCut | 5047 | 47 | — |
| keptStillNewest | 5095 | 5 | — |
| refreshDefined | 5116 | 8 | defCount |
| saveArgs | 5126 | 16 | — |
| definitionMade | 5142 | 27 | — |
| setInput | 5170 | 8 | — |
| ansResolved | 5184 | 13 | — |
| ansAgain | 5202 | 22 | ansLater |
| announce | 5247 | 7 | — |
| formBoxes | 5280 | 1 | — |
| cfRow | 5282 | 1 | — |
| cfCol | 5283 | 1 | — |
| cfOp | 5284 | 1 | — |
| cfBig | 5285 | 1 | — |
| cfT | 5286 | 1 | — |
| cfLbl | 5287 | 1 | — |
| textWidth | 5387 | 1 | — |
| cfTeX | 5389 | 1 | — |
| renderTeX | 5390 | 4 | — |
| scanBox | 5398 | 11 | — |
| boxText | 5410 | 5 | — |
| isName | 5415 | 1 | — |
| asUnknown | 5418 | 5 | — |
| formUnknown | 5426 | 1 | — |
| formDefinedVar | 5428 | 9 | — |
| formVar | 5438 | 5 | — |
| formValue | 5443 | 10 | — |
| eqNames | 5454 | 4 | — |
| countEq | 5458 | 1 | — |
| formProblems | 5460 | 36 | — |
| formMissing | 5497 | 9 | — |
| openForm | 5507 | 121 | editTarget |
| makeFormBox | 5628 | 47 | editTarget |
| parseMatrix | 5690 | 24 | — |
| matrixLayout | 5714 | 50 | — |
| saveMatrixCells | 5764 | 3 | — |
| buildMatrixGrid | 5768 | 34 | editTarget |
| cellPos | 5803 | 7 | — |
| showCellPos | 5810 | 5 | — |
| matrixExpr | 5815 | 26 | — |
| equationsLayout | 5843 | 10 | — |
| saveEqCells | 5853 | 1 | — |
| buildEquations | 5854 | 34 | editTarget |
| eqHint | 5888 | 2 | — |
| removeEquation | 5890 | 10 | — |
| eqVarNames | 5901 | 6 | — |
| eqSide | 5908 | 5 | — |
| solveExpr | 5913 | 13 | — |
| matrixProblem | 5927 | 4 | — |
| closeForm | 5931 | 11 | editTarget |
| formNext | 5943 | 4 | — |
| focusBox | 5950 | 8 | editTarget |
| formMove | 5959 | 11 | — |
| formEnter | 5973 | 17 | — |
| formChanged | 5990 | 63 | — |
| revealResult | 6057 | 14 | — |
| formInsert | 6072 | 17 | — |
| formCalculate | 6089 | 16 | editTarget |
| formSnapshot | 6114 | 8 | — |
| formRestore | 6122 | 8 | — |
| formRemember | 6131 | 19 | — |
| keepDraft | 6153 | 5 | — |
| updateFormBar | 6158 | 5 | — |
| formStep | 6164 | 14 | — |
| formClear | 6178 | 10 | editTarget |
| formMenu | 6189 | 23 | — |
| matrixCells | 6213 | 10 | — |
| setMatrixCells | 6223 | 12 | editTarget |
| matrixEdit | 6236 | 8 | — |
| pastedDecimals | 6253 | 6 | — |
| pasteValue | 6261 | 6 | — |
| ungroupPasted | 6269 | 10 | — |
| pastedValues | 6280 | 11 | — |
| pasteChoice | 6291 | 48 | — |
| pastedExpr | 6346 | 8 | — |
| pasteToHistory | 6354 | 26 | — |
| undoPasteToHistory | 6380 | 27 | — |
| parseBlock | 6407 | 17 | — |
| formPaste | 6424 | 42 | — |
| splitTop | 6468 | 11 | — |
| formFromExpr | 6479 | 41 | — |
| markFaultyBox | 6522 | 8 | — |
| hasX | 6536 | 1 | — |
| hasVar | 6537 | 1 | — |
| r6 | 6538 | 1 | — |
| eqVars | 6539 | 4 | — |
| formGraphable | 6543 | 19 | — |
| resultNumbers | 6563 | 11 | — |
| around | 6574 | 1 | — |
| pairText | 6575 | 1 | — |
| formGraph | 6576 | 83 | — |
| plotMatrixRows | 6660 | 11 | — |
| plotSystem | 6672 | 15 | — |
| matrixRows | 6698 | 15 | — |
| graphRoute | 6713 | 32 | — |
| graphOf | 6745 | 23 | — |
| graphLabel | 6769 | 2 | — |
| plottable | 6776 | 3 | — |
| updateNextBox | 6785 | 1 | — |
| beforeClose | 6787 | 4 | — |
| selectBox | 6793 | 17 | — |
| firstPart | 6812 | 5 | — |
| lineRefs | 6824 | 1 | — |
| expandLineRefs | 6825 | 20 | — |
| expandHistRefs | 6847 | 16 | — |
| insertText | 6866 | 7 | — |
| wrapValue | 6873 | 12 | — |
| shownRoundNote | 6887 | 7 | — |
| roundHowText | 6895 | 5 | — |
| legacyInsertText | 6901 | 20 | — |
| approxDecimal | 6926 | 4 | — |
| halfUlp | 6931 | 5 | — |
| applyUnc | 6938 | 9 | — |
| settlePM | 6951 | 1 | — |
| settleUnc | 6956 | 14 | — |
| pmRight | 6988 | 1 | — |
| NUM_APPROXED | 6989 | 1 | — |
| lossKind | 6990 | 14 | — |
| decNoEndZeros | 7005 | 1 | — |
| lossFound | 7008 | 17 | — |
| settleLoss | 7027 | 31 | — |
| lossPreview | 7060 | 6 | — |
| decParts | 7067 | 6 | — |
| sigDigits | 7074 | 1 | — |
| roundSig | 7076 | 12 | — |
| decAgree | 7089 | 7 | — |
| curPrecision | 7097 | 1 | — |
| ansPrecision | 7101 | 1 | — |
| ansBack | 7117 | 10 | ansLater |
| hpGet | 7131 | 1 | — |
| bigDecimal | 7133 | 3 | — |
| shownDecimal | 7137 | 5 | — |
| refApprox | 7143 | 10 | — |
| refineRefs | 7157 | 19 | — |
| endsWithValue | 7188 | 11 | — |
| startsWithValue | 7200 | 6 | — |
| isFunctionName | 7206 | 4 | — |
| insertResult | 7211 | 32 | tapRef |
| addTapMark | 7245 | 9 | — |
| dropTapMark | 7254 | 1 | tapMarks |
| pruneTapMarks | 7256 | 6 | tapMarks |
| tapMarkOf | 7262 | 1 | — |
| paintTapMark | 7263 | 8 | — |
| paintTapMarks | 7271 | 1 | — |
| renderHistory | 7279 | 39 | histPinned, olderJob, olderLeft |
| drawOlderLater | 7318 | 4 | — |
| drawOlder | 7322 | 14 | olderLeft |
| drawAllOlder | 7337 | 1 | — |
| prettyExpr | 7341 | 12 | — |
| historyItem | 7354 | 52 | — |
| fitResultBox | 7408 | 21 | — |
| fitMatrices | 7434 | 16 | — |
| oneItems | 7455 | 1 | — |
| oneLinesOff | 7456 | 1 | — |
| oneLineMay | 7457 | 11 | — |
| oneLines | 7468 | 14 | — |
| edgeFade | 7484 | 6 | — |
| fadeSel | 7494 | 1 | — |
| fadesIn | 7495 | 6 | — |
| dropStrayClick | 7508 | 9 | — |
| bindLongPress | 7517 | 22 | — |
| placeNumbers | 7543 | 45 | numQ |
| lineFsMax | 7594 | 1 | — |
| lineFsApply | 7595 | 8 | — |
| lineSizeSheet | 7603 | 32 | sheetResolve |
| historyMenu | 7635 | 89 | — |
| functionOfX | 7727 | 8 | — |
| outerParens | 7736 | 9 | — |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| nextSteps | 7755 | 57 | — |
| moneyOf | 7814 | 7 | — |
| toolWith | 7824 | 9 | — |
| convertWith | 7834 | 13 | — |
| runStep | 7847 | 4 | — |
| runStepOnly | 7851 | 11 | — |
| keepWithOpts | 7863 | 8 | — |
| refreshSteps | 7874 | 3 | — |
| refreshStepsNow | 7877 | 13 | — |
| vtDec | 7897 | 6 | — |
| vtScale | 7903 | 1 | — |
| vtText | 7904 | 6 | — |
| vtXs | 7911 | 25 | — |
| vtValue | 7938 | 20 | — |
| openValueTable | 7958 | 101 | — |
| detailRows | 8068 | 35 | — |
| openWhole | 8110 | 189 | wholeSeq, wvCancel |
| openDetails | 8299 | 64 | sheetResolve |
| detailGraph | 8364 | 31 | — |
| unitRows | 8396 | 20 | — |
| rowActions | 8416 | 7 | — |
| stepSplit | 9528 | 12 | — |
| stepRaw | 9540 | 22 | — |
| stepFits | 9563 | 2 | — |
| factoredAnswer | 9566 | 1 | — |
| stepJob | 9570 | 16 | — |
| STEP_OPTS | 9587 | 1 | — |
| stepNum | 9588 | 12 | — |
| stepValues | 9600 | 9 | — |
| stepCheck | 9611 | 60 | — |
| stepCheck2 | 9673 | 37 | — |
| openSteps | 9712 | 112 | histPinned, sheetResolve, stepSeq |
| historyChanged | 9825 | 7 | — |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| showFromBand | 9867 | 7 | fromBand |
| hideFromBand | 9874 | 1 | fromBand |
| editFromBand | 9875 | 8 | — |
| ANGLE_NAME | 9888 | 1 | — |
| lineOpts | 9889 | 1 | — |
| angleNote | 9890 | 6 | — |
| startHistEdit | 9896 | 26 | histEdit |
| markEditing | 9922 | 1 | — |
| syncLiveRow | 9930 | 59 | — |
| liveCell | 9996 | 41 | liveCellOn, liveComposing |
| fromCell | 10038 | 7 | — |
| caretX | 10047 | 1 | — |
| liveCaret | 10056 | 9 | — |
| liveCellOff | 10065 | 7 | liveCellOn, liveComposing |
| cellSpot | 10075 | 14 | — |
| revealCaret | 10089 | 16 | histPinned |
| queueLive | 10105 | 1 | liveQ |
| endHistEdit | 10110 | 11 | histEdit |
| defName | 10122 | 1 | — |
| escRe | 10123 | 1 | — |
| usesName | 10124 | 1 | — |
| ansUses | 10125 | 1 | — |
| refsAt | 10129 | 1 | — |
| ansGone | 10132 | 7 | — |
| ansIdx | 10140 | 1 | — |
| withAns | 10141 | 9 | — |
| snapEntry | 10153 | 1 | — |
| putEntry | 10154 | 1 | — |
| recalcLine | 10156 | 26 | — |
| editDependents | 10184 | 12 | — |
| isAnsNow | 10199 | 1 | — |
| engineAsHistory | 10200 | 10 | — |
| redrawEntries | 10210 | 9 | — |
| revealHistLine | 10223 | 33 | histPinned, histReveal |
| flashLines | 10257 | 11 | — |
| applyHistEdit | 10269 | 91 | histEdit |
| tapButton | 10361 | 6 | — |
| sheet | 10370 | 17 | sheetResolve |
| closeSheet | 10387 | 9 | sheetResolve |
| confirmSheet | 10396 | 3 | — |
| MOVED | 10417 | 6 | — |
| buildDrawer | 10423 | 21 | — |
| openDrawer | 10444 | 6 | — |
| closeDrawer | 10450 | 8 | — |
| historyActions | 10460 | 12 | — |
| menuAction | 10475 | 24 | — |
| emptyHistoryToast | 10507 | 5 | — |
| clearAllHistory | 10512 | 36 | clearUndo, histNo |
| remapRefsOutside | 10549 | 9 | undoText |
| panel | 10562 | 38 | — |
| pinAnswer | 10606 | 64 | — |
| fitTitle | 10673 | 7 | — |
| closePanel | 10681 | 12 | — |

### examples

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| takeNextOpts | 10701 | 1 | nextOpts |
| STARTERS | 10706 | 14 | — |
| runStarter | 10720 | 6 | nextOpts |
| useExample | 10868 | 5 | — |
| openExamples | 10873 | 31 | — |

### catalogs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| loadCatalog | 10907 | 29 | — |
| addRegionCurrency | 10942 | 7 | — |
| catName | 10986 | 1 | — |
| openCatalog | 11121 | 73 | — |
| catalogRow | 11194 | 31 | — |
| functionTemplate | 11227 | 11 | — |
| useItem | 11238 | 5 | — |
| unitText | 11280 | 5 | — |
| loadSugData | 11285 | 7 | sugLoading |
| buildSugData | 11292 | 26 | sugData |
| sugContext | 11320 | 11 | — |
| lookupUnit | 11331 | 15 | — |
| unitsIn | 11348 | 14 | — |
| unitNote | 11362 | 1 | — |
| conversionChips | 11364 | 13 | — |
| nameChips | 11379 | 38 | — |
| unitCategory | 11418 | 4 | — |
| showSuggest | 11422 | 11 | — |
| applySuggest | 11434 | 15 | — |
| ARG_WORDS | 11454 | 40 | — |
| ARG_FUNCS | 11494 | 62 | — |
| argContext | 11561 | 18 | — |
| updateArgHint | 11579 | 31 | ahHidden, ahOpen |
| updateSuggest | 11614 | 12 | sugSeq |

### plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| kindName | 11642 | 1 | — |
| topParts | 11644 | 12 | — |
| topEquals | 11657 | 9 | — |
| lineItems | 11668 | 28 | — |
| equal2dKey | 11700 | 1 | — |
| equal2dFor | 11701 | 9 | — |
| plotItems | 11710 | 7 | — |
| boxKind | 11718 | 1 | — |
| tRange | 11720 | 1 | — |
| sampleCurve | 11722 | 27 | — |
| marchCells | 11751 | 48 | — |
| gridAxis | 11799 | 1 | — |
| computeImplicit | 11801 | 45 | — |
| implicitWindow | 11847 | 8 | — |
| shownExpr | 11858 | 1 | — |
| setItems | 11859 | 25 | — |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| slIsLetter | 11896 | 1 | — |
| sliderLetters | 11898 | 13 | — |
| withSliders | 11912 | 4 | — |
| sliderOf | 11919 | 9 | — |
| sliderSet | 11928 | 5 | — |
| sliderNum | 11934 | 5 | — |
| sliderValues | 11939 | 5 | — |
| sliderShown | 11944 | 1 | — |
| sliderBox | 11947 | 125 | sheetResolve |
| sliderRedraw2d | 12073 | 22 | — |
| sliderGif | 12097 | 39 | — |
| frameWithBand | 12137 | 12 | — |
| closedCurve | 12151 | 6 | — |
| selfCrossings | 12163 | 35 | — |
| crossesItself | 12198 | 38 | — |
| overlapShare | 12239 | 36 | — |
| curvesBoxOf | 12275 | 1 | — |
| curveValue | 12276 | 14 | — |
| curveToolsChanged | 12290 | 23 | — |
| computeCurves | 12313 | 9 | — |
| curvesBox | 12323 | 8 | — |
| drawCurves | 12331 | 19 | — |
| nearestCurvePoint | 12351 | 10 | — |
| openPlot | 12361 | 174 | — |
| openPlotWith | 12543 | 30 | — |
| numValue | 12577 | 4 | — |
| exactText | 12582 | 5 | — |
| applyPending | 12588 | 35 | — |
| compute | 12623 | 84 | — |
| autoView | 12707 | 50 | — |
| ctlRoom | 12758 | 4 | — |
| withoutRoom | 12763 | 5 | — |
| gifRoom | 12769 | 5 | — |
| niceStep | 12774 | 6 | — |
| engineNum | 12781 | 3 | — |
| fmt | 12785 | 7 | — |
| gridValues | 12794 | 8 | — |
| viewOk | 12803 | 4 | — |
| draw | 12807 | 108 | — |
| drawAreaEdges | 12918 | 27 | — |
| shortValue | 12947 | 10 | — |
| zoom | 12957 | 11 | — |
| setupPlotGestures | 12988 | 134 | — |
| showPoint | 13122 | 22 | — |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildCalc2d | 13148 | 42 | — |
| measRound | 13194 | 1 | — |
| measShow | 13195 | 4 | — |
| measAnswer | 13200 | 13 | — |
| measBegin | 13216 | 4 | — |
| measSeen | 13220 | 1 | — |
| buildMeasure2d | 13221 | 14 | — |
| measTap | 13236 | 26 | — |
| calcFunctionsChanged | 13262 | 6 | — |
| drawTangent | 13269 | 14 | — |
| markFeatures | 13284 | 31 | — |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| iOpts | 13325 | 1 | — |
| sampleOpts | 13329 | 1 | — |
| fullTurn | 13330 | 1 | — |
| subXY | 13332 | 6 | — |
| absBars | 13341 | 10 | — |
| recipSqrt | 13352 | 10 | — |
| symText | 13363 | 6 | — |
| exactIntegral | 13374 | 22 | — |
| sumVector | 13398 | 8 | — |
| tsIntegral | 13411 | 19 | — |
| tsResult | 13432 | 7 | — |
| trustedDigits | 13439 | 1 | — |
| gkParts | 13446 | 13 | — |
| tsAnnulus | 13465 | 18 | — |
| tsDisk | 13483 | 1 | — |
| roundIntegrand | 13485 | 11 | — |
| simpsonRect | 13498 | 27 | — |
| fmtV | 13525 | 1 | — |
| bestValue | 13527 | 4 | — |
| sumValues | 13532 | 13 | — |
| shownValue | 13545 | 1 | — |
| valueShown | 13553 | 1 | — |
| exactForm | 13555 | 6 | — |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| simpleIn | 13574 | 22 | — |
| realSamples | 13597 | 5 | — |
| nonRealAt | 13603 | 5 | — |
| realEdge | 13610 | 16 | — |
| realIntervals | 13629 | 25 | — |
| intersectParts | 13655 | 8 | — |
| realParts | 13667 | 12 | — |
| rangeNums | 13680 | 6 | — |
| partsText | 13687 | 1 | — |
| realNote | 13688 | 2 | — |
| noRealText | 13690 | 1 | — |
| infiniteText | 13691 | 1 | — |
| symInfo | 13697 | 14 | — |
| curveLength | 13714 | 24 | — |
| computeLength | 13741 | 61 | — |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildArea2d | 13808 | 56 | — |
| syncAreaBox | 13865 | 8 | — |
| setAreaOpen | 13875 | 11 | — |
| revToggled | 13888 | 11 | — |
| revFailed | 13907 | 6 | — |
| revLit | 13913 | 1 | — |
| revTo3d | 13914 | 25 | — |
| revHint | 13941 | 5 | — |
| revReady | 13948 | 7 | — |
| buildShapes | 13959 | 27 | — |
| buildShapes2d | 13986 | 1 | — |
| drawShape2d | 13989 | 10 | — |
| areaFunctionsChanged | 14000 | 19 | — |
| areaG | 14019 | 1 | — |
| areaGExpr | 14020 | 1 | — |
| areaTyped | 14024 | 1 | — |
| areaPairChanged | 14025 | 64 | — |
| areaEdgeMoved | 14092 | 16 | — |
| findCrossings | 14110 | 32 | — |
| niceNumber | 14144 | 14 | — |
| short | 14158 | 1 | — |
| numberPart | 14160 | 4 | — |
| splitRoots | 14165 | 8 | — |
| computeArea | 14176 | 9 | — |
| areaKey | 14186 | 4 | — |
| showAreaMode | 14190 | 7 | — |
| setAreaMode | 14197 | 11 | — |
| revealArea | 14209 | 9 | — |
| computeAreaOnly | 14219 | 72 | — |
| numberPartVec | 14291 | 1 | — |
| seriesY | 14294 | 11 | — |
| drawArea | 14305 | 88 | — |
| fmtK | 14394 | 5 | — |
| revState | 14400 | 4 | — |
| revUndoable | 14404 | 12 | — |
| revRestore | 14416 | 7 | — |
| revOpen | 14424 | 1 | — |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| revParen | 14443 | 1 | — |
| revMinus | 14444 | 1 | — |
| revPretty | 14446 | 1 | — |
| revArc | 14449 | 8 | — |
| revAt | 14458 | 1 | — |
| revSolve | 14461 | 8 | — |
| revCuts | 14473 | 33 | — |
| revSamplesOf | 14507 | 6 | — |
| revPieces | 14514 | 5 | — |
| revIntegral | 14522 | 19 | — |
| revConst | 14542 | 5 | — |
| revSolid | 14552 | 3 | — |
| revWashers | 14556 | 54 | — |
| pieceCuts | 14611 | 1 | — |
| revShells | 14613 | 137 | — |
| revSymmetric | 14751 | 13 | — |
| computeSections | 14778 | 76 | — |
| buildRevolution | 14857 | 139 | — |
| revPappus | 14999 | 30 | — |
| revRow | 15031 | 11 | — |
| revShow | 15044 | 4 | — |
| revCurves | 15060 | 1 | — |
| canTurn | 15061 | 1 | — |
| noFnReason | 15063 | 11 | — |
| syncCurveMode | 15075 | 11 | — |
| curveSolidExprs | 15088 | 6 | — |
| radValue | 15095 | 4 | — |
| radText | 15099 | 5 | — |
| curveSolidShape | 15110 | 204 | — |
| curveEnd | 15316 | 16 | — |
| computeCurveSolid | 15333 | 163 | iRad |
| curveSurfRows | 15499 | 18 | — |
| noSurfText | 15517 | 1 | — |
| halfAngleSpeed | 15520 | 22 | — |
| halfAnglePieces | 15544 | 18 | — |
| curveSpeed | 15564 | 5 | — |
| drawCurveSolid | 15571 | 23 | — |
| curveSolid3d | 15596 | 11 | — |
| curveSolidModel | 15609 | 64 | — |
| computeRevolution | 15675 | 111 | — |
| drawRevAxis | 15788 | 28 | — |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| partialOf | 15823 | 13 | — |
| buildPartial3d | 15836 | 29 | — |
| partialSurfacesChanged | 15865 | 8 | — |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SHAPES3D | 15887 | 1 | — |
| shapeTo3d | 15889 | 7 | — |
| buildVolume3d | 15896 | 141 | — |
| volumeAuto | 16039 | 10 | — |
| volumeAndSurface | 16051 | 5 | — |
| drawSphere | 16058 | 25 | — |
| clearVolume | 16084 | 8 | — |
| setVolumeShade | 16094 | 14 | — |
| solidNow | 16116 | 7 | — |
| showSolidValues | 16123 | 17 | — |
| solidRefresh | 16141 | 4 | — |
| closeVolumeBox | 16146 | 6 | — |
| volumeSurfacesChanged | 16153 | 30 | — |
| volumeSetup | 16184 | 10 | — |
| realRegion | 16204 | 9 | — |
| findRealRegion | 16213 | 58 | — |
| signChanges | 16272 | 9 | — |
| polar | 16281 | 1 | — |
| regionExpr | 16284 | 6 | — |
| regionNumeric | 16292 | 10 | — |
| regionDigits | 16303 | 1 | — |
| regionExact | 16309 | 1 | — |
| regionIntegral | 16312 | 9 | — |
| aboutValue | 16322 | 1 | — |
| computeVolume | 16325 | 32 | — |
| encOffer | 16360 | 9 | — |
| computeSurface | 16371 | 64 | — |
| encD | 16458 | 1 | — |
| encGrid | 16460 | 5 | — |
| encParts | 16466 | 22 | — |
| encEdge | 16490 | 14 | — |
| nearSimples | 16505 | 12 | — |
| nearSimple | 16517 | 1 | — |
| shiftSq | 16519 | 1 | — |
| encValues | 16521 | 1 | — |
| encRound | 16523 | 39 | — |
| encRect | 16564 | 33 | — |
| encSum | 16599 | 28 | — |
| encNumeric | 16629 | 6 | — |
| encText | 16636 | 12 | — |
| encExpr | 16650 | 13 | — |
| encIntegral | 16665 | 20 | — |
| encRegion | 16688 | 34 | — |
| computeEnclosed | 16723 | 72 | — |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| AND_WORD | 16812 | 1 | — |
| CUS_DEF | 16813 | 2 | — |
| parseIneqs | 16827 | 16 | — |
| cusP | 16844 | 1 | — |
| customRegion | 16846 | 97 | — |
| ineqPieces | 16945 | 69 | — |
| tsGrid | 17017 | 17 | — |
| TS_T | 17034 | 1 | — |
| TS_W | 17034 | 1 | — |
| pieceExpr | 17036 | 7 | — |
| pieceGrid | 17043 | 14 | — |
| pieceText | 17058 | 7 | — |
| cusBest | 17066 | 4 | — |
| cusIntegral | 17072 | 32 | — |
| cusGridIntegral | 17106 | 9 | — |
| cusShade | 17116 | 10 | — |
| computeCustom | 17127 | 80 | — |
| encFits | 17211 | 1 | — |
| plotExprs | 17217 | 17 | — |
| plotNote | 17235 | 12 | — |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| sampleExprs | 17308 | 1 | — |
| thumbContext | 17310 | 8 | — |
| thumbCurve | 17319 | 25 | — |
| thumb2d | 17344 | 29 | — |
| thumb3d | 17375 | 65 | — |
| buildSamples | 17441 | 17 | — |
| seeGraphFrom | 17461 | 13 | — |
| drawSample2d | 17474 | 4 | — |
| lnum | 17485 | 1 | — |
| lessonDot | 17486 | 6 | — |
| fact | 17492 | 1 | — |
| lessonKey | 17542 | 1 | — |
| drawLesson2d | 17543 | 5 | — |
| lessonUpdate | 17549 | 23 | — |
| lessonKeep | 17573 | 9 | — |
| drawSample3d | 17582 | 18 | — |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| VIEWS3D | 17613 | 6 | — |
| resetView3d | 17620 | 1 | — |
| endTurn3d | 17623 | 6 | — |
| setView3d | 17630 | 17 | — |
| closeViewMenu3d | 17648 | 4 | — |
| toggleViewMenu3d | 17652 | 13 | — |
| viridis | 17667 | 5 | — |
| hexRgb | 17672 | 1 | — |
| build3d | 17673 | 174 | — |
| zRange3d | 17848 | 11 | — |
| openPlot3dWith | 17861 | 49 | — |
| endRev3d | 17911 | 6 | — |
| showBack3d | 17919 | 9 | — |
| openSolid3d | 17935 | 32 | — |
| showModel3d | 17969 | 16 | — |
| realHost | 17987 | 1 | — |
| syncRealRow | 17988 | 5 | — |
| loadReal | 17995 | 4 | — |
| realMesh | 18001 | 11 | — |
| realTexts | 18013 | 5 | — |
| openReal | 18018 | 11 | — |
| realArrived | 18033 | 18 | realLast |
| syncSecRow | 18052 | 16 | — |
| syncSeeRow | 18073 | 47 | — |
| seeSomething | 18123 | 10 | — |
| labText | 18134 | 1 | — |
| levelStep | 18137 | 1 | — |
| syncLevelRow | 18138 | 9 | — |
| setLevel3d | 18149 | 13 | — |
| modelValuesChanged | 18164 | 4 | — |
| startFill | 18169 | 17 | — |
| endModel3d | 18188 | 13 | — |
| nearLevel3d | 18203 | 16 | — |
| DIG_KINDS | 18232 | 1 | — |
| DIG_DEF | 18234 | 1 | — |
| digEngineMax | 18236 | 1 | — |
| digits | 18238 | 9 | — |
| digitsGroupChanged | 18248 | 1 | — |
| digSpecPic | 18252 | 5 | — |
| digRound | 18259 | 29 | — |
| digText | 18289 | 8 | — |
| digPic | 18298 | 1 | — |
| geoKind | 18300 | 1 | — |
| csvNum | 18302 | 1 | — |
| digitsChanged | 18306 | 8 | — |
| digitsGroupRows | 18318 | 79 | — |
| points3dData | 18398 | 7 | — |
| sliderRedraw3d | 18407 | 15 | — |
| frame3d | 18423 | 7 | — |
| compute3d | 18430 | 161 | — |
| legend3d | 18594 | 22 | — |
| joinedSolid | 18621 | 25 | — |
| mirroredPairs | 18650 | 18 | — |
| meetMirrored | 18671 | 11 | — |
| withPairs | 18683 | 10 | — |
| solidColors | 18696 | 5 | — |
| refineClips | 18709 | 56 | — |
| batchOf | 18769 | 1 | — |
| rimJobs | 18772 | 12 | — |
| specRims | 18801 | 73 | — |
| guessRims | 18879 | 25 | — |
| refineRims | 18910 | 35 | — |
| refineMirrored | 18952 | 38 | — |
| keepEqual3d | 18998 | 4 | — |
| keepRims3d | 19005 | 6 | — |
| rimsKept | 19011 | 9 | — |
| setEqual3d | 19020 | 5 | — |
| equal3dNow | 19025 | 6 | — |
| clearMark3d | 19031 | 1 | — |
| zoom3d | 19032 | 1 | — |
| requestDraw3d | 19033 | 1 | — |
| cssRgb | 19037 | 1 | — |
| mixRgb | 19038 | 1 | — |
| hslRgb | 19039 | 4 | — |
| volumeColor | 19047 | 31 | — |
| triBuf | 19099 | 12 | — |
| lampMap | 19123 | 50 | — |
| lampLit | 19180 | 28 | — |
| boxBlur | 19210 | 16 | — |
| floorShadow | 19241 | 23 | — |
| lampInBox | 19265 | 4 | — |
| floorLayer | 19272 | 54 | — |
| smoothStep | 19327 | 1 | — |
| surfacePaint | 19334 | 177 | — |
| matLook | 19545 | 9 | — |
| gl3dGroups | 19564 | 41 | — |
| gl3dWanted | 19607 | 1 | — |
| devFlag | 19610 | 1 | — |
| gl3dReady | 19611 | 1 | — |
| gl3dHide | 19613 | 1 | — |
| techBadgeText | 19617 | 6 | — |
| techBadge3d | 19623 | 14 | — |
| gl3dInit | 19738 | 47 | — |
| gl3dPeelTargets | 19786 | 11 | — |
| gl3dPaint | 19806 | 133 | — |
| parabolaSlope | 19941 | 9 | — |
| gridNormals | 19954 | 41 | — |
| rimModel | 20011 | 101 | — |
| liquidMesh | 20132 | 161 | — |
| rasterTri | 20297 | 34 | — |
| liquidPaint | 20340 | 195 | EXPT |
| startGrow | 20540 | 21 | — |
| showAngle3d | 20561 | 1 | — |
| setAngle3d | 20563 | 8 | — |
| shadowCrossFade | 20574 | 13 | — |
| turnShadow | 20593 | 16 | — |
| newMesh | 20624 | 1 | — |
| pp | 20626 | 1 | — |
| lineSeg | 20629 | 5 | — |
| curveSeg | 20636 | 8 | — |
| arcSeg | 20646 | 5 | — |
| earClip | 20653 | 32 | — |
| revolve | 20691 | 39 | — |
| profileOutline | 20731 | 7 | — |
| scaleMesh | 20739 | 5 | — |
| extrude | 20746 | 30 | — |
| rgbCss | 20776 | 1 | — |
| modelColors | 20778 | 5 | — |
| headPts | 20785 | 5 | — |
| pfSimplify | 20802 | 14 | — |
| profileModel | 20816 | 67 | — |
| shapeModel | 20891 | 110 | — |
| tankModel | 21006 | 69 | — |
| standingLiquid | 21076 | 26 | — |
| lyingLiquid | 21105 | 50 | — |
| meshToTris | 21158 | 20 | — |
| glassPaint | 21183 | 58 | — |
| seamPath | 21242 | 9 | — |
| modelOverlay | 21254 | 251 | — |
| modelData | 21506 | 4 | — |
| draw3d | 21510 | 782 | — |
| buildMeasure3d | 22293 | 13 | — |
| measTap3d | 22306 | 21 | — |
| pick3d | 22327 | 25 | — |
| setup3dGestures | 22358 | 102 | — |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| HEAD_TYPES | 22578 | 1 | — |
| HEAD_MORE | 22579 | 1 | — |
| headGeo | 22581 | 8 | — |
| glPiece | 22590 | 1 | — |
| glSum | 22591 | 1 | — |
| circleSeg | 22593 | 1 | — |
| headVolume | 22596 | 1 | — |
| headStanding | 22597 | 6 | — |
| headLying | 22603 | 10 | — |
| headTank | 22614 | 1 | — |
| headTankV | 22615 | 13 | — |
| headTankTop | 22628 | 1 | — |
| headSizes | 22661 | 12 | — |
| headRow | 22673 | 19 | — |
| tankHeadPic | 22693 | 19 | — |
| tankPic | 22716 | 22 | — |
| gaussLegendre | 22740 | 17 | — |
| ellipsoidAreaNum | 22761 | 13 | — |
| ellipsoidArea | 22776 | 13 | — |
| tankTop | 22796 | 1 | — |
| geoValue | 22821 | 7 | — |
| geoSizeProblem | 22831 | 22 | — |
| geoProblem | 22854 | 26 | — |
| openShapes | 22883 | 512 | — |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| PF_EX | 23404 | 5 | — |
| PF_ROWS200 | 23410 | 1 | — |
| pfPoints | 23412 | 16 | — |
| pfShape | 23429 | 57 | — |
| pfExact | 23487 | 2 | — |
| pfDensity | 23490 | 12 | — |
| openProfileTool | 23502 | 186 | — |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| shareApi | 23695 | 1 | — |
| legendWords | 23698 | 1 | — |
| shareMark | 23701 | 1 | — |
| shareFull | 23702 | 1 | — |
| graphPng | 23703 | 25 | — |
| drawMark | 23729 | 5 | — |
| wrapText | 23736 | 12 | — |
| cardCanvas | 23748 | 8 | — |
| answerPng | 23757 | 19 | — |
| tablePng | 23777 | 22 | — |
| shareData | 23800 | 6 | — |
| shareGraph2d | 23806 | 4 | — |
| shareGraph3d | 23810 | 16 | sheetResolve |
| gif3d | 23829 | 35 | — |
| gifEncode | 23867 | 43 | — |
| gifLzw | 23911 | 18 | — |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stlShow | 23945 | 1 | — |
| meshNew | 23947 | 1 | — |
| meshPt | 23948 | 6 | — |
| meshTri | 23954 | 1 | — |
| meshRevolve | 23956 | 10 | — |
| meshLoft | 23968 | 12 | — |
| meshDone | 23981 | 12 | — |
| meshVolume | 23993 | 9 | — |
| meshCheck | 24004 | 18 | — |
| stlText | 24023 | 12 | — |
| polySimplify | 24036 | 20 | — |
| stlSamples | 24058 | 5 | — |
| stlAt | 24065 | 11 | — |
| stlGrid | 24077 | 1 | — |
| stlMeridians | 24082 | 44 | — |
| stlSections | 24127 | 25 | — |
| stlProfilePoly | 24155 | 13 | — |
| stlBuild | 24170 | 35 | — |
| openStlSheet | 24207 | 55 | savingWhat, sheetResolve |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSections | 24275 | 208 | — |
| showSphere | 24484 | 8 | — |

### user definitions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| userDefs | 24505 | 14 | — |
| noteNames | 24520 | 10 | — |
| defineAgain | 24532 | 20 | — |
| openDefs | 24552 | 148 | — |
| updateVarsBtn | 24701 | 7 | — |
| invalidateCatalogs | 24709 | 15 | sugData, sugLoading |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtTime | 24727 | 9 | — |
| openRates | 24736 | 27 | ratesTime |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| histFiltered | 24770 | 1 | — |
| openHistSearch | 24777 | 11 | histQuery |
| closeHistSearch | 24788 | 10 | histQuery |
| filterHistory | 24798 | 16 | — |
| openHistSelect | 24833 | 15 | histSel, selLast |
| closeHistSelect | 24848 | 11 | histSel, selSeq |
| toggleSelected | 24859 | 10 | selLast |
| selectRange | 24870 | 10 | selLast |
| updateSelected | 24880 | 33 | selSeq |
| answerNumber | 24916 | 12 | — |
| valueNumber | 24929 | 5 | — |
| numbersOf | 24936 | 12 | — |
| selMore | 24948 | 29 | — |
| numbersTo | 24978 | 5 | — |
| copySelected | 24983 | 6 | — |
| sheetNumber | 24994 | 4 | — |
| tableAnswer | 24998 | 10 | — |
| tableExpr | 25011 | 5 | — |
| copySelectedTable | 25016 | 24 | — |
| promptSheet | 25041 | 19 | sheetResolve |

### memory keys

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildMemRow | 25066 | 12 | — |
| showMemory | 25078 | 4 | — |
| memOp | 25082 | 16 | memory |

### what is new

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statsWith | 25129 | 6 | — |
| NEWS | 25138 | 11 | — |
| tryTextbook | 25150 | 5 | — |
| closeNews | 25157 | 1 | newsCard |
| showNews | 25158 | 20 | newsCard, newsShown |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| DIGIT_SCREENS | 25193 | 19 | — |
| inGroup | 25216 | 1 | — |
| digitScreen | 25217 | 1 | — |
| digitsChosen | 25220 | 10 | — |
| digitsIsChanged | 25231 | 1 | — |
| digitsMax | 25233 | 4 | — |
| regionCurrency | 25262 | 9 | — |
| currencyDecimals | 25272 | 4 | — |
| MONEY | 25277 | 1 | moneyCur |
| roundDigits | 25286 | 48 | — |
| jsDigits | 25336 | 1 | — |
| groupedNum | 25338 | 12 | — |
| digitsRule | 25354 | 6 | — |
| digitsMark | 25363 | 1 | digitsSeen |
| fmtDigits | 25371 | 9 | — |
| fmtDigitsDec | 25383 | 9 | — |
| shownBefore | 25395 | 14 | — |
| seenExact | 25411 | 1 | — |
| rowDigits | 25414 | 1 | — |
| decimalsOf | 25420 | 5 | — |
| digitsPrecision | 25429 | 9 | — |
| shownRule | 25439 | 5 | — |
| digitsText | 25450 | 21 | — |
| digitsAuto | 25473 | 21 | — |
| digitsDesc | 25494 | 1 | — |
| digitsNow | 25495 | 13 | — |
| digitsClearAll | 25509 | 4 | — |
| screenDigitsChanged | 25515 | 5 | — |
| digitsButton | 25521 | 11 | — |
| digitsSheet | 25536 | 93 | sheetResolve |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtNum | 25636 | 8 | — |
| boxNum | 25656 | 3 | — |
| decOf | 25664 | 3 | — |
| decAlign | 25667 | 1 | — |
| decAdd | 25668 | 1 | — |
| decMul | 25669 | 1 | — |
| decNeg | 25670 | 1 | — |
| decCmp | 25671 | 1 | — |
| decDivText | 25674 | 7 | — |
| decText | 25683 | 6 | — |
| decShown | 25689 | 1 | — |
| nfKey | 25694 | 1 | — |
| nfOf | 25695 | 1 | — |
| swapNumFmt | 25696 | 7 | — |
| numBox | 25705 | 1 | — |
| boxReading | 25710 | 9 | — |
| plainNum | 25720 | 1 | — |
| convertBox | 25727 | 23 | — |
| boxLines | 25751 | 1 | — |
| heldBox | 25754 | 12 | — |
| toolSaved | 25771 | 18 | — |
| exprNum | 25794 | 1 | — |
| exprIn | 25795 | 1 | — |
| fmtMoney | 25800 | 1 | — |
| coreMoney | 25803 | 1 | — |
| settingsNow | 25806 | 1 | — |
| moneyStepText | 25810 | 1 | — |
| moneyScale | 25811 | 1 | — |
| numFmtTools | 25822 | 19 | — |
| simpleTool | 25841 | 210 | — |
| showTable | 26053 | 15 | — |
| saveTableCsv | 26069 | 17 | savingWhat |
| ROUNDING | 26095 | 1 | — |
| unitWord | 26096 | 1 | — |
| unitButtons | 26100 | 9 | — |
| addUnit | 26112 | 12 | — |
| openPriceTool | 26126 | 61 | — |
| openPercentTool | 26188 | 25 | — |
| openUnitPriceTool | 26217 | 66 | — |
| splitExact | 26291 | 13 | — |
| openSplitTool | 26304 | 32 | — |
| openLoanTool | 26337 | 60 | — |
| yearLabel | 26400 | 1 | — |
| openSavingsTool | 26402 | 30 | — |
| investLine | 26438 | 4 | — |
| priceAuto | 26445 | 1 | — |
| money | 26447 | 1 | — |
| signed | 26448 | 1 | — |
| shares | 26449 | 1 | — |
| floorMoneyE | 26451 | 1 | — |
| floorMoney | 26452 | 1 | — |
| feeOf | 26454 | 8 | — |
| countExact | 26466 | 6 | — |
| shareCount | 26472 | 1 | — |
| countRatio | 26475 | 1 | — |
| countMsg | 26476 | 1 | — |
| openPnlTool | 26480 | 52 | — |
| buyLine | 26534 | 9 | — |
| buyLines | 26543 | 9 | — |
| openAvgCostTool | 26553 | 84 | — |
| openMarginTool | 26643 | 66 | — |
| openPosSizeTool | 26711 | 41 | — |
| openYieldTool | 26754 | 68 | — |
| openCarryTool | 26823 | 33 | — |
| fxRate | 26860 | 6 | — |
| openFxStockTool | 26866 | 50 | — |
| eraOf | 26920 | 4 | — |
| isToday | 26927 | 1 | — |
| parseDate | 26929 | 20 | — |
| dayNum | 26949 | 1 | — |
| fromDay | 26950 | 1 | — |
| WEEK | 26951 | 1 | — |
| dateText | 26953 | 1 | — |
| dateIn | 26956 | 1 | — |
| openDateTool | 26957 | 45 | — |
| parseHM | 27003 | 15 | — |
| hmText | 27018 | 1 | — |
| ampm12 | 27022 | 5 | — |
| ampm12Ask | 27028 | 6 | — |
| openTimeTool | 27034 | 38 | — |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fuelTo | 27080 | 1 | — |
| fuelFrom | 27081 | 1 | — |
| CONV_KINDS | 27084 | 6 | — |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statTableOk | 27103 | 2 | — |
| STAT_EX | 27105 | 5 | — |
| statNum | 27111 | 12 | — |
| statNumAll | 27126 | 5 | — |
| statVal | 27133 | 9 | — |
| statPlain | 27147 | 14 | — |
| statTextTo | 27166 | 10 | — |
| statsTextsTo | 27178 | 10 | — |
| statsAmbiguous | 27189 | 10 | — |
| statCsvRows | 27203 | 14 | — |
| statMedian | 27217 | 1 | — |
| statSum | 27221 | 5 | — |
| statOne | 27227 | 17 | — |
| allSame | 27247 | 1 | — |
| statLine | 27250 | 17 | — |
| statR2 | 27269 | 10 | — |
| statModels | 27280 | 104 | — |
| NOTE_EX | 27399 | 5 | — |
| noteExpand | 27409 | 14 | — |
| slipKey | 27451 | 1 | — |
| notePasteRead | 27453 | 155 | — |
| importDecode | 27623 | 16 | — |
| importCsvRows | 27640 | 18 | — |
| noteOwnTable | 27661 | 7 | — |
| importParse | 27669 | 33 | — |
| importFailText | 27702 | 9 | — |
| messageSheet | 27713 | 12 | sheetResolve |
| importArrived | 27728 | 73 | statImport |
| openImportFile | 27803 | 17 | importPicker |
| noteRenumber | 27828 | 1 | — |
| NOTE_TABLE_EX | 27834 | 2 | — |
| noteWord | 27837 | 1 | — |
| noteUses | 27839 | 9 | — |
| openNotesTool | 27848 | 643 | savingWhat, statImport |
| statLgamma | 28496 | 9 | — |
| DISTS | 28506 | 7 | — |
| distCheck | 28515 | 7 | — |
| distPdf | 28523 | 14 | — |
| distMoments | 28538 | 7 | — |
| distRange | 28545 | 8 | — |
| distExpr | 28556 | 9 | — |
| distDiscreteQuantile | 28573 | 41 | — |
| binomExactAtLeast | 28616 | 27 | — |
| chartCanvas | 28644 | 15 | — |
| niceTicks | 28660 | 8 | — |
| tickNum | 28668 | 1 | — |
| binStep | 28672 | 10 | — |
| statPoly | 28683 | 20 | — |
| STAT_CURVE_SHORT | 28704 | 1 | — |
| fitLocked | 28706 | 1 | — |
| openStatsTool | 28707 | 681 | sheetResolve, statImport, statsFmtTo |
| openConverter | 29388 | 157 | — |

### tools

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| toolNorm | 29751 | 1 | — |
| toolMatches | 29752 | 6 | — |
| toolTexts | 29763 | 13 | toolTextsLoading |
| loadIT | 29776 | 1 | — |
| loadIT0 | 29785 | 4 | — |
| toolMoment | 29794 | 1 | — |
| toolCopy | 29795 | 1 | — |
| toolKeep | 29796 | 1 | — |
| toolMemo | 29798 | 1 | — |
| toolMemoTable | 29799 | 1 | — |
| itApi | 29800 | 8 | — |
| loadCAD | 29809 | 1 | — |
| loadCAD0 | 29815 | 4 | — |
| cadApi | 29819 | 12 | — |
| openCAD | 29831 | 4 | — |
| pickCad | 29837 | 20 | cadPicker |
| cadTool | 29862 | 8 | — |
| cadArrived | 29870 | 26 | cadSeq |
| loadAR | 29897 | 1 | — |
| loadAR0 | 29900 | 4 | — |
| arApi | 29906 | 7 | arDrawnLast |
| openAR | 29913 | 3 | — |
| loadTech | 29919 | 4 | — |
| jsonOf | 29923 | 1 | — |
| techApi | 29924 | 23 | — |
| openTech | 29947 | 3 | — |
| addToolLine | 29952 | 11 | histPinned |
| openToolLine | 29963 | 1 | — |
| itKindOf | 29968 | 10 | — |
| itWork | 29978 | 4 | — |
| itPreview | 29983 | 8 | itSeq |
| itCommit | 29991 | 6 | — |
| updateItBand | 30000 | 16 | itBand, itBandKind |
| openIT | 30016 | 3 | — |
| useTool | 30019 | 11 | — |
| toolRow | 30030 | 5 | — |
| openTools | 30035 | 34 | — |
| PH_CATS | 30078 | 2 | — |
| PV | 30081 | 23 | — |
| PHYS | 30106 | 144 | — |
| sigDigits | 30251 | 8 | — |
| sigRound | 30261 | 13 | — |
| unitShow | 30275 | 1 | — |
| supNum | 30276 | 1 | — |
| unitDim | 30279 | 8 | — |
| physValue | 30289 | 11 | — |
| physParse | 30301 | 6 | — |
| physSolve | 30308 | 40 | — |
| openPhysicsTool | 30348 | 185 | — |
| PR_UNITS | 30541 | 1 | — |
| PR_LEVELS | 30542 | 1 | — |
| prRng | 30545 | 5 | — |
| prGcd | 30550 | 1 | — |
| prQ | 30551 | 1 | — |
| prQtext | 30552 | 1 | — |
| prPoly | 30555 | 9 | — |
| prMake | 30565 | 75 | — |
| prSteps | 30641 | 1 | — |
| prAsk | 30642 | 6 | — |
| prAnswer | 30649 | 8 | — |
| prParts | 30658 | 7 | — |
| prJudge | 30666 | 23 | — |
| prHint | 30690 | 11 | — |
| prRedo | 30701 | 1 | — |
| prRedoAdd | 30702 | 1 | — |
| prRedoDel | 30703 | 1 | — |
| PR_IT_UNITS | 30707 | 2 | — |
| prIsIT | 30709 | 1 | — |
| prSub | 30710 | 1 | — |
| prGroup4 | 30711 | 1 | — |
| prMakeIT | 30712 | 76 | — |
| prAskIT | 30788 | 26 | — |
| prAnswerIT | 30814 | 12 | — |
| prJudgeIT | 30826 | 18 | — |
| prHintIT | 30845 | 25 | — |
| IT_FIELDS | 30873 | 32 | — |
| itGoName | 31021 | 6 | — |
| itGo | 31027 | 4 | — |
| itIndexInto | 31032 | 23 | — |
| openITIndex | 31055 | 12 | — |
| prPrintPage | 31069 | 13 | — |
| prPrint | 31082 | 10 | prLastPrint |
| openPracticeTool | 31092 | 107 | — |
| LEARN_CARDS | 31202 | 74 | — |
| LEARN_LEVELS | 31286 | 1 | — |
| cardOf | 31295 | 1 | — |
| levelName | 31296 | 1 | — |
| openLearn | 31297 | 29 | — |
| cardGraph | 31327 | 34 | — |
| cardExample | 31362 | 18 | — |
| cardSection | 31380 | 1 | — |
| openCard | 31382 | 34 | — |
| autoArgs | 31417 | 10 | — |
| openAutoCard | 31427 | 27 | — |
| keyWhere | 31458 | 8 | — |
| howShown | 31466 | 1 | — |
| howGo | 31467 | 1 | — |
| howRow | 31468 | 9 | — |
| cardForLine | 31478 | 24 | — |
| cardKeys | 31503 | 1 | — |
| cardHow | 31508 | 7 | — |
| lsE | 31516 | 1 | — |
| lsS | 31517 | 1 | — |
| lessonFill | 31528 | 10 | — |
| prHow | 31539 | 1 | — |
| unitSheet | 31542 | 10 | — |
| newestLine | 31555 | 1 | — |
| openToolId | 31556 | 1 | — |
| open3dTry | 31557 | 7 | — |
| needLine | 31564 | 1 | — |
| APP_CARDS | 31565 | 36 | — |
| openAppCard | 31601 | 9 | — |
| ownFormulas | 31620 | 4 | — |
| openAreaTool | 31625 | 7 | — |
| openRevolutionTool | 31633 | 7 | — |

### lists

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| listTabs | 31645 | 8 | — |
| openLists | 31653 | 6 | — |
| recalcWithDigits | 31663 | 38 | — |

### result actions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| beforeNote | 31716 | 2 | — |
| copyActs | 31718 | 1 | — |
| valueSheet | 31719 | 6 | — |
| resultSheet | 31727 | 12 | — |
| shownToEngine | 31741 | 7 | — |
| keepResult | 31753 | 38 | histPinned |

### settings

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSettings | 31905 | 198 | S, lastSaved |
| settingsChanged | 32103 | 31 | groupShown, mathShown, page, page2, wrapShown |
| updateChips | 32136 | 10 | — |
| fitBar | 32150 | 8 | — |
| setPrecisionNow | 32161 | 10 | — |
| precisionSheet | 32172 | 14 | — |
| cycle | 32186 | 7 | — |

### about

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| rateApp | 32212 | 5 | — |
| shareApp | 32218 | 6 | — |
| sendFeedback | 32226 | 9 | — |
| openAbout | 32235 | 51 | — |
| loadLicenses | 32287 | 10 | — |
| openLicenses | 32297 | 26 | — |

### Pro

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| proPrompt | 32330 | 36 | sheetResolve |
| termsNotice | 32367 | 5 | — |
| openTerms | 32375 | 1 | — |
| cautionLine | 32381 | 4 | — |
| joinSentences | 32386 | 4 | — |
| PRO_FIXED | 32391 | 7 | — |
| PRO_PHOTO_LANG | 32403 | 1 | — |
| PRO_LINE | 32405 | 24 | — |
| PRO_INFO | 32430 | 32 | — |
| proFeatures | 32466 | 7 | — |
| proIco | 32496 | 6 | — |
| freeFeatures | 32503 | 6 | — |
| openPro | 32509 | 7 | — |
| proStrip | 32520 | 18 | — |
| fillPro | 32538 | 78 | — |
| buyPro | 32616 | 4 | — |
| restorePro | 32620 | 5 | — |
| proChanged | 32626 | 11 | PRO |

### export

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| historyCsv | 32642 | 30 | — |
| plainNumber | 32673 | 5 | — |
| clearHistImport | 32686 | 4 | histImport |
| importHistory | 32690 | 6 | histImport |
| fitFormOk | 32710 | 1 | — |
| histArith | 32711 | 15 | — |
| histValueOk | 32726 | 1 | — |
| histDec | 32734 | 1 | — |
| histKindCell | 32738 | 1 | — |
| histSolFits | 32744 | 7 | — |
| histValueFits | 32753 | 13 | — |
| histToolFromFile | 32770 | 15 | — |
| histKeyExpr | 32786 | 1 | — |
| histFromComma | 32788 | 7 | — |
| histFromFile | 32799 | 6 | — |
| histExprFromFile | 32808 | 4 | — |
| histMinute | 32814 | 1 | — |
| histFileSame | 32827 | 21 | — |
| histAnswerKey | 32851 | 6 | — |
| histSameLine | 32857 | 7 | — |
| renumberRead | 32868 | 12 | histNo |
| histTimeFromFile | 32881 | 6 | — |
| parseHistoryFile | 32888 | 65 | — |
| histCsvKey | 32958 | 1 | — |
| readHistoryFile | 32967 | 66 | histPinned |
| historyFileText | 33037 | 1 | — |
| exportHistory | 33038 | 21 | — |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| quickApi | 33065 | 5 | — |
| quickLabels | 33070 | 7 | — |
| syncWidget | 33078 | 9 | widgetSent |
| syncQuick | 33088 | 5 | — |
| quickRow | 33094 | 6 | — |
| quickMatches | 33103 | 5 | — |
| openQuickSheet | 33121 | 29 | sheetResolve |
| quickSteps | 33151 | 22 | sheetResolve |
| quickAnswer | 33174 | 7 | — |
| fileSaved | 33181 | 14 | savingWhat |

### back/pause

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| RESET_PARTS | 33216 | 7 | — |
| resetKeys | 33227 | 14 | — |
| resetSheet | 33241 | 23 | sheetResolve |
| undoKept | 33266 | 12 | — |
| undoReady | 33280 | 4 | — |
| UNDO_FULL | 33284 | 2 | — |
| ENGINE_WAIT | 33286 | 1 | — |
| undoAfterFailure | 33289 | 7 | — |
| resetAll | 33296 | 29 | histNo |
| deleteUserDefs | 33326 | 5 | — |
| putBackDefs | 33332 | 10 | — |
| resetUndo | 33342 | 20 | — |
| BACKUP_PARTS | 33402 | 7 | — |
| backupPartOf | 33411 | 9 | — |
| plainObj | 33420 | 1 | — |
| nameOk | 33422 | 1 | — |
| textOk | 33423 | 1 | — |
| defVarOk | 33424 | 1 | — |
| defFuncOk | 33425 | 1 | — |
| backupValue | 33427 | 38 | — |
| backupCheck | 33468 | 45 | — |
| utf8Size | 33515 | 10 | — |
| megabytes | 33525 | 1 | — |
| groupedInt | 33526 | 1 | — |
| backupOver | 33528 | 35 | — |
| backupData | 33564 | 23 | — |
| backupExport | 33587 | 35 | savingWhat |
| backupSaved | 33623 | 12 | — |
| backupImportPick | 33637 | 18 | backupPicker |
| backupFailText | 33655 | 13 | — |
| backupArrived | 33669 | 7 | — |
| backupSheet | 33677 | 25 | sheetResolve |
| backupApply | 33703 | 45 | — |
| closeBackupTip | 33752 | 1 | backupTip |
| maybeBackupTip | 33753 | 21 | backupTip |

### boot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SKINS | 33786 | 3 | — |
| activeSkin | 33789 | 1 | — |
| skinFace | 33791 | 6 | — |
| openSettingAt | 33798 | 8 | — |
| openThemes | 33807 | 5 | — |
| closeSkinTip | 33817 | 1 | skinTip |
| maybeSkinTip | 33818 | 21 | skinTip |
| tellBars | 33842 | 8 | barsTold |
| applyKeyHints | 33852 | 7 | — |
| addKeyHint | 33860 | 4 | — |
| syncKeyHints | 33864 | 6 | — |
| fitKeyHints | 33872 | 13 | — |
| applyTheme | 33886 | 23 | appearanceTold, skinShown |
| autoUpdateRates | 33917 | 17 | ratesTime |
| localizeStatic | 33941 | 20 | — |
| chooseLanguage | 33964 | 5 | — |
| langAutoLabel | 33970 | 5 | — |
| langAutoNote | 33975 | 1 | — |
| setLanguage | 33976 | 25 | — |
| boot | 34025 | 28 | — |
| startupMark | 34058 | 8 | — |
| startEngine | 34066 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime |
