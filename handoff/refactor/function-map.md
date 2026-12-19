# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,125、ページの関数の一番上の関数 1,487、共有の変数（let）140。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 |
|---|---|---|---|
| draw3d | 21550 | 782 | 3D plot |
| openStatsTool | 28741 | 681 | statistics (1.12.0, C4) |
| openNotesTool | 27882 | 643 | statistics (1.12.0, C4) |
| openShapes | 22923 | 512 | shapes: area, length, volume |
| modelOverlay | 21294 | 251 | 3D plot |
| commitWork | 4678 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |
| simpleTool | 25876 | 209 | everyday calculations (1.12.0, C1) |
| openSections | 24315 | 208 | volume from measured values (1.11.0) |
| curveSolidShape | 15150 | 204 | solids of revolution (2D graph, 1.11.0) |
| openSettings | 31935 | 198 | settings |
| liquidPaint | 20380 | 195 | 3D plot |
| openWhole | 8150 | 189 | next steps and details (1.15.0) |
| openProfileTool | 23542 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) |
| openPhysicsTool | 30380 | 185 | tools |
| surfacePaint | 19374 | 177 | 3D plot |
| openPlot | 12401 | 174 | sliders (1.15.0) |
| build3d | 17713 | 174 | 3D plot |
| computeCurveSolid | 15373 | 163 | solids of revolution (2D graph, 1.11.0) |
| compute3d | 18470 | 161 | 3D plot |
| liquidMesh | 20172 | 161 | 3D plot |
| openConverter | 29422 | 157 | statistics (1.12.0, C4) |
| notePasteRead | 27487 | 155 | statistics (1.12.0, C4) |
| openDefs | 24592 | 148 | user definitions |
| PHYS | 30138 | 144 | tools |
| buildVolume3d | 15936 | 141 | volume (3D graph) |
| buildRevolution | 14897 | 139 | solids of revolution (2D graph, 1.11.0) |
| revShells | 14653 | 137 | solids of revolution (2D graph, 1.11.0) |
| setupPlotGestures | 13028 | 134 | sliders (1.15.0) |
| gl3dPaint | 19846 | 133 | 3D plot |
| casTry | 4146 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10409 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1289 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| history | 1160 | 73 | 9 | addToolLine, clearAllHistory, commitWork, historyMenu, keepResult, openSteps, readHistoryFile, resetAll, undoPasteToHistory |
| editTarget | 2237 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26102 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1188 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9881 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1296 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1743 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1978 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24766 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7319 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2202 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24872 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27760 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1293 | 43 | 2 | keepLine, releaseKept |
| histSel | 1269 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1298 | 7 | 2 | liveCell, liveCellOff |
| page | 1578 | 7 | 2 | setPage, settingsChanged |
| sugData | 11294 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33753 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1269 | 4 | 2 | closeNews, showNews |
| fromBand | 1299 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 441 | 3 | 2 | ansAgain, ansBack |
| committing | 4655 | 3 | 2 | commit, commitWork |
| skinTip | 33818 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1269 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1298 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1369 | 2 | 2 | autoFold, foldKeys |
| stopping | 4655 | 2 | 2 | commit, commitWork |
| refitT | 562 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 624 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1269 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1297 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4655 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10740 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11294 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11294 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32712 | 1 | 2 | clearHistImport, importHistory |
| S | 594 | 78 | 1 | openSettings |
| NF | 664 | 47 | 1 | applyNumFmt |
| commaMode | 664 | 36 | 1 | applyNumFmt |
| engineReady | 2750 | 11 | 1 | startEngine |
| ansNos | 1204 | 8 | 1 | setAnsNos |
| PRO | 810 | 6 | 1 | proChanged |
| keysFolded | 1787 | 6 | 1 | foldKeys |
| dualKeys | 1743 | 5 | 1 | applyDualKeys |
| histTouching | 1312 | 4 | 1 | histTouchEnd |
| rpnKeys | 1696 | 4 | 1 | buildKeypad |
| digitsSeen | 25402 | 4 | 1 | digitsMark |
| histReveal | 1302 | 3 | 1 | revealHistLine |
| pinch | 1429 | 3 | 1 | bindPinch |
| olderJob | 7319 | 3 | 1 | renderHistory |
| engineName | 32232 | 3 | 1 | startEngine |
| toastTimer | 282 | 2 | 1 | toast |
| ansFromPage | 451 | 2 | 1 | setAnsFromPage |
| memory | 1271 | 2 | 1 | memOp |
| liveRes | 1297 | 2 | 1 | showPreview |
| progEl | 1915 | 2 | 1 | progBand |
| previewTimer | 2750 | 2 | 1 | exprChanged |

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
| histLineCheck | 1165 | 12 | — |
| numberLines | 1189 | 6 | histNo |
| ansSkip | 1203 | 1 | — |
| setAnsNos | 1212 | 4 | ansNos |
| ansOf | 1218 | 13 | — |
| ansFollowHistory | 1233 | 12 | — |
| ansNowIndex | 1246 | 6 | — |
| saveHistoryNow | 1259 | 1 | — |
| trimHistory | 1262 | 6 | — |
| clip | 1274 | 1 | — |

### elements

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stickEnd | 1323 | 6 | histStickT |
| histToEnd | 1329 | 1 | — |
| histUser | 1330 | 1 | — |
| pinHistHere | 1331 | 1 | histPinned |
| markHistScrolled | 1357 | 4 | histScrolled |
| autoFold | 1372 | 10 | autoFolded |
| keysBackAtEnd | 1383 | 5 | histPinned, histStickTill, histStickY |
| histTouchEnd | 1405 | 1 | histDragged, histFlingTill, histTouching, histUserTill |
| keepHistEnd | 1411 | 5 | — |
| pinchBusy | 1430 | 1 | — |
| pinchApply | 1433 | 9 | — |
| freezeLong | 1446 | 9 | — |
| thawLong | 1455 | 1 | — |
| bindPinch | 1456 | 26 | pinch, pinchDone, pinchTipTimer |
| varText | 1564 | 1 | — |
| makeKey | 1603 | 43 | — |
| bindPress | 1649 | 26 | — |
| openVarPop | 1678 | 14 | — |
| closeVarPop | 1692 | 1 | — |
| buildKeypad | 1697 | 41 | naturalRow, rpnKeys |
| applyDualKeys | 1745 | 17 | dualKeys, page2 |
| compactKeys | 1768 | 1 | — |
| applyCompactKeys | 1769 | 12 | — |
| foldKeys | 1788 | 16 | autoFolded, keysFolded |
| bindKeySwipes | 1804 | 35 | — |
| setPage | 1839 | 13 | page, page2 |
| renderPage | 1852 | 13 | — |
| updateToolbar | 1865 | 9 | — |
| progOn | 1885 | 1 | — |
| progDigitOk | 1886 | 4 | — |
| progType | 1891 | 7 | — |
| progInt | 1899 | 5 | — |
| progParts | 1904 | 11 | — |
| progBand | 1916 | 10 | progEl |
| progSave | 1926 | 1 | — |
| rpnClean | 1942 | 9 | — |
| rpnItem | 1952 | 8 | — |
| rpnLine | 1961 | 1 | — |
| rpnFill | 1963 | 6 | — |
| rpnRenumber | 1970 | 7 | — |
| rpnAllowed | 1977 | 1 | — |
| rpnSave | 1979 | 1 | — |
| rpnSnap | 1980 | 1 | — |
| rpnKey | 1984 | 7 | — |
| rpnArg | 1994 | 14 | — |
| rpnWork | 2011 | 8 | commitUnc |
| histEditing | 2021 | 1 | — |
| rpnTake | 2022 | 15 | — |
| rpnOp | 2037 | 25 | rpnBusy |
| rpnEnter | 2062 | 11 | rpnBusy |
| rpnSwap | 2073 | 11 | rpnBusy |
| rpnDrop | 2084 | 6 | — |
| rpnUndo | 2090 | 7 | — |
| rpnShown | 2101 | 12 | — |
| rpnPaint | 2114 | 29 | rpnEl |
| openProgKeys | 2145 | 6 | — |
| progRefresh | 2152 | 5 | progLast |
| progPaint | 2157 | 37 | progSeq |
| offerUndo | 2203 | 5 | undoText |
| dropUndo | 2208 | 5 | undoText |
| setExpr | 2226 | 8 | — |
| tgt | 2238 | 1 | — |
| targetChanged | 2239 | 1 | — |
| boxSelected | 2241 | 1 | — |
| insert | 2242 | 32 | — |
| naturalKey | 2279 | 17 | — |
| naturalMove | 2298 | 11 | — |
| mlOn | 2316 | 1 | — |
| mlLoad | 2317 | 10 | — |
| mlSetup | 2328 | 29 | — |
| mlTakeFocus | 2357 | 1 | — |
| mlFromField | 2360 | 12 | — |
| mlChanged | 2373 | 12 | — |
| mlTidy | 2388 | 5 | — |
| mlWords | 2394 | 5 | — |
| mlTeX | 2404 | 15 | — |
| mlInsert | 2420 | 11 | — |
| mlAction | 2432 | 9 | — |
| action | 2441 | 86 | — |
| toggleKeyboard | 2528 | 12 | kbdMinH, kbdW |
| fitText | 2641 | 14 | — |
| autosize | 2655 | 19 | — |
| wrapScroll | 2677 | 7 | — |
| wrapWidth | 2684 | 15 | — |
| revealX | 2699 | 15 | — |
| focusExpr | 2714 | 10 | — |
| normalizeJa | 2728 | 7 | — |
| normalizeExpr | 2735 | 5 | — |
| normalizeField | 2740 | 7 | — |
| noteField | 2757 | 9 | — |
| stepField | 2766 | 13 | — |
| syncTyping | 2781 | 1 | — |
| exprChanged | 2782 | 19 | livePending, previewTimer |
| withoutOpenTo | 2803 | 1 | — |
| updateMathView | 2807 | 29 | — |
| sameAsNotation | 2837 | 8 | — |
| mathMarks | 2848 | 9 | — |
| naturalSource | 2860 | 8 | — |
| revealAt | 2868 | 10 | — |
| revealIn | 2879 | 5 | — |
| inputNotes | 2913 | 72 | — |
| withNotes | 2986 | 10 | — |
| previewFor | 2998 | 26 | — |
| runPreview | 3024 | 32 | previewAgain, previewBusy |
| displayText | 3062 | 16 | — |
| shownText | 3079 | 6 | — |
| displayResult | 3085 | 6 | — |
| copyResultText | 3093 | 5 | — |
| latexOf | 3101 | 31 | — |
| unitsTeX | 3135 | 20 | — |
| ungroupText | 3157 | 6 | — |
| copyDisplayResult | 3163 | 4 | — |
| resultText | 3167 | 4 | — |
| splitMatrices | 3178 | 40 | — |
| supText | 3231 | 1 | — |
| topApprox | 3233 | 13 | — |
| resultLines | 3247 | 7 | — |
| hasUnits | 3255 | 1 | — |
| noEndZeros | 3260 | 7 | — |
| numberNodes | 3270 | 41 | — |
| plainInto | 3312 | 13 | — |
| groupText | 3331 | 14 | — |
| mathWords | 3349 | 62 | mathWordsMade |
| mathInto | 3413 | 8 | — |
| mjLoad | 3427 | 18 | — |
| mjRedraw | 3447 | 37 | mjChain |
| resultLine | 3484 | 7 | — |
| showResult | 3491 | 20 | — |
| fitLines | 3513 | 27 | — |
| mathResult | 3546 | 5 | — |
| isMisplaced | 3681 | 1 | — |
| ignoredNote | 3682 | 6 | — |
| endsOpen | 3689 | 1 | — |
| localMessage | 3690 | 11 | — |
| sayable | 3709 | 1 | — |
| POLE | 3710 | 1 | — |
| UNDEFINED | 3711 | 1 | — |
| typedCall | 3713 | 11 | — |
| TOO_LARGE | 3724 | 1 | — |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| casOn | 3737 | 1 | — |
| casKind | 3738 | 15 | — |
| casRuleForm | 3757 | 11 | — |
| casUnsolved | 3769 | 7 | — |
| casApproxOnly | 3779 | 6 | — |
| casAntiOdd | 3789 | 10 | — |
| casHint | 3801 | 13 | — |
| casLoad | 3815 | 5 | casLoading |
| CAS_FAIL | 3820 | 9 | — |
| casFailText | 3831 | 1 | — |
| casPlain | 3838 | 1 | — |
| casShownPlain | 3839 | 1 | — |
| casPlainReply | 3844 | 6 | — |
| casSame | 3851 | 5 | — |
| casNum | 3872 | 6 | — |
| casClose | 3880 | 5 | — |
| ckVerdict | 3885 | 1 | — |
| listOf | 3886 | 1 | — |
| casCheck | 3887 | 107 | — |
| casBoolNum | 3995 | 5 | — |
| casDefinite | 4005 | 46 | — |
| casPoleFail | 4057 | 28 | — |
| casSidesFail | 4089 | 23 | — |
| topSplit | 4113 | 9 | — |
| casAngled | 4128 | 1 | — |
| giacPairExact | 4134 | 12 | — |
| casTry | 4146 | 130 | casUsed |
| withGiac | 4281 | 19 | — |
| undoneMessage | 4300 | 63 | — |
| topArgs | 4364 | 10 | — |
| engineForm | 4378 | 75 | — |
| exactAgain | 4464 | 11 | — |
| fixIntegral | 4475 | 31 | — |
| QUANTITY | 4512 | 15 | — |
| quantityName | 4527 | 1 | — |
| dimText | 4529 | 12 | — |
| mismatchNote | 4541 | 4 | — |
| showUnitLine | 4546 | 25 | — |
| showPreview | 4579 | 8 | livePending, liveRes |
| squashExpr | 4591 | 1 | — |
| sameAsTyped | 4592 | 1 | — |
| showPreviewIn | 4593 | 32 | — |
| inchHint | 4628 | 7 | — |
| inchNote | 4635 | 11 | — |
| cutMessage | 4647 | 6 | — |
| commit | 4666 | 12 | committing, stopping |
| commitWork | 4678 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, history, olderLeft, stopping |
| keptOpts | 4926 | 1 | — |
| keptStale | 4927 | 1 | — |
| keptGoesOn | 4929 | 1 | — |
| flashRecorded | 4933 | 7 | flashTimer |
| keepLine | 4940 | 40 | kept, sugSeq, tapMarks |
| keptFit | 4984 | 19 | — |
| releaseKept | 5005 | 31 | kept |
| keptCut | 5041 | 47 | — |
| keptStillNewest | 5089 | 5 | — |
| refreshDefined | 5110 | 8 | defCount |
| saveArgs | 5120 | 16 | — |
| definitionMade | 5136 | 27 | — |
| setInput | 5164 | 8 | — |
| ansResolved | 5178 | 13 | — |
| ansAgain | 5196 | 22 | ansLater |
| announce | 5241 | 7 | — |
| formBoxes | 5274 | 1 | — |
| cfRow | 5276 | 1 | — |
| cfCol | 5277 | 1 | — |
| cfOp | 5278 | 1 | — |
| cfBig | 5279 | 1 | — |
| cfT | 5280 | 1 | — |
| cfLbl | 5281 | 1 | — |
| textWidth | 5381 | 1 | — |
| cfTeX | 5383 | 1 | — |
| renderTeX | 5384 | 4 | — |
| scanBox | 5392 | 11 | — |
| boxText | 5404 | 5 | — |
| isName | 5409 | 1 | — |
| asUnknown | 5412 | 5 | — |
| formUnknown | 5420 | 1 | — |
| formDefinedVar | 5422 | 9 | — |
| formVar | 5432 | 5 | — |
| formValue | 5437 | 10 | — |
| eqNames | 5448 | 4 | — |
| countEq | 5452 | 1 | — |
| formProblems | 5454 | 36 | — |
| formMissing | 5491 | 9 | — |
| openForm | 5501 | 121 | editTarget |
| makeFormBox | 5622 | 47 | editTarget |
| parseMatrix | 5684 | 24 | — |
| matrixLayout | 5708 | 50 | — |
| saveMatrixCells | 5758 | 3 | — |
| buildMatrixGrid | 5762 | 34 | editTarget |
| cellPos | 5797 | 7 | — |
| showCellPos | 5804 | 5 | — |
| matrixExpr | 5809 | 26 | — |
| equationsLayout | 5837 | 10 | — |
| saveEqCells | 5847 | 1 | — |
| buildEquations | 5848 | 34 | editTarget |
| eqHint | 5882 | 2 | — |
| removeEquation | 5884 | 10 | — |
| eqVarNames | 5895 | 6 | — |
| eqSide | 5902 | 5 | — |
| solveExpr | 5907 | 13 | — |
| matrixProblem | 5921 | 4 | — |
| closeForm | 5925 | 11 | editTarget |
| formNext | 5937 | 4 | — |
| focusBox | 5944 | 8 | editTarget |
| formMove | 5953 | 11 | — |
| formEnter | 5967 | 17 | — |
| formChanged | 5984 | 63 | — |
| revealResult | 6051 | 14 | — |
| formInsert | 6066 | 17 | — |
| formCalculate | 6083 | 16 | editTarget |
| formSnapshot | 6108 | 8 | — |
| formRestore | 6116 | 8 | — |
| formRemember | 6125 | 19 | — |
| keepDraft | 6147 | 5 | — |
| updateFormBar | 6152 | 5 | — |
| formStep | 6158 | 14 | — |
| formClear | 6172 | 10 | editTarget |
| formMenu | 6183 | 23 | — |
| matrixCells | 6207 | 10 | — |
| setMatrixCells | 6217 | 12 | editTarget |
| matrixEdit | 6230 | 8 | — |
| pastedDecimals | 6247 | 6 | — |
| pasteValue | 6255 | 6 | — |
| ungroupPasted | 6263 | 10 | — |
| pastedValues | 6274 | 11 | — |
| pasteChoice | 6285 | 48 | — |
| pastedExpr | 6340 | 8 | — |
| pasteToHistory | 6348 | 26 | — |
| undoPasteToHistory | 6374 | 27 | history |
| parseBlock | 6401 | 17 | — |
| formPaste | 6418 | 42 | — |
| splitTop | 6462 | 11 | — |
| formFromExpr | 6473 | 41 | — |
| markFaultyBox | 6516 | 8 | — |
| hasX | 6530 | 1 | — |
| hasVar | 6531 | 1 | — |
| r6 | 6532 | 1 | — |
| eqVars | 6533 | 4 | — |
| formGraphable | 6537 | 19 | — |
| resultNumbers | 6557 | 9 | — |
| around | 6566 | 1 | — |
| pairText | 6567 | 1 | — |
| formGraph | 6568 | 83 | — |
| plotMatrixRows | 6652 | 11 | — |
| plotSystem | 6664 | 15 | — |
| matrixRows | 6690 | 15 | — |
| graphRoute | 6705 | 32 | — |
| graphOf | 6737 | 23 | — |
| graphLabel | 6761 | 2 | — |
| plottable | 6768 | 3 | — |
| updateNextBox | 6777 | 1 | — |
| beforeClose | 6779 | 4 | — |
| selectBox | 6785 | 17 | — |
| firstPart | 6804 | 5 | — |
| lineRefs | 6816 | 1 | — |
| expandLineRefs | 6817 | 20 | — |
| expandHistRefs | 6839 | 16 | — |
| insertText | 6858 | 7 | — |
| wrapValue | 6865 | 12 | — |
| shownRoundNote | 6879 | 7 | — |
| roundHowText | 6887 | 5 | — |
| legacyInsertText | 6893 | 20 | — |
| approxDecimal | 6918 | 4 | — |
| halfUlp | 6923 | 5 | — |
| applyUnc | 6930 | 9 | — |
| settlePM | 6942 | 24 | — |
| settleUnc | 6970 | 14 | — |
| pmRight | 7001 | 21 | — |
| NUM_APPROXED | 7022 | 1 | — |
| lossKind | 7023 | 14 | — |
| decNoEndZeros | 7038 | 1 | — |
| lossFound | 7041 | 17 | — |
| settleLoss | 7060 | 39 | — |
| lossPreview | 7101 | 6 | — |
| decParts | 7108 | 6 | — |
| sigDigits | 7115 | 1 | — |
| roundSig | 7117 | 12 | — |
| decAgree | 7130 | 7 | — |
| curPrecision | 7138 | 1 | — |
| ansPrecision | 7142 | 1 | — |
| ansBack | 7158 | 10 | ansLater |
| hpGet | 7172 | 1 | — |
| bigDecimal | 7174 | 3 | — |
| shownDecimal | 7178 | 5 | — |
| refApprox | 7184 | 10 | — |
| refineRefs | 7198 | 19 | — |
| endsWithValue | 7229 | 11 | — |
| startsWithValue | 7241 | 6 | — |
| isFunctionName | 7247 | 4 | — |
| insertResult | 7252 | 32 | tapRef |
| addTapMark | 7286 | 9 | — |
| dropTapMark | 7295 | 1 | tapMarks |
| pruneTapMarks | 7297 | 6 | tapMarks |
| tapMarkOf | 7303 | 1 | — |
| paintTapMark | 7304 | 8 | — |
| paintTapMarks | 7312 | 1 | — |
| renderHistory | 7320 | 39 | histPinned, olderJob, olderLeft |
| drawOlderLater | 7359 | 4 | — |
| drawOlder | 7363 | 14 | olderLeft |
| drawAllOlder | 7378 | 1 | — |
| prettyExpr | 7382 | 12 | — |
| historyItem | 7395 | 52 | — |
| fitResultBox | 7449 | 21 | — |
| fitMatrices | 7475 | 16 | — |
| oneItems | 7496 | 1 | — |
| oneLinesOff | 7497 | 1 | — |
| oneLineMay | 7498 | 11 | — |
| oneLines | 7509 | 14 | — |
| edgeFade | 7525 | 6 | — |
| fadeSel | 7535 | 1 | — |
| fadesIn | 7536 | 6 | — |
| dropStrayClick | 7549 | 9 | — |
| bindLongPress | 7558 | 22 | — |
| placeNumbers | 7584 | 45 | numQ |
| lineFsMax | 7635 | 1 | — |
| lineFsApply | 7636 | 8 | — |
| lineSizeSheet | 7644 | 32 | sheetResolve |
| historyMenu | 7676 | 89 | history |
| functionOfX | 7768 | 8 | — |
| outerParens | 7777 | 9 | — |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| nextSteps | 7796 | 57 | — |
| moneyOf | 7855 | 7 | — |
| toolWith | 7865 | 9 | — |
| convertWith | 7875 | 13 | — |
| runStep | 7888 | 4 | — |
| runStepOnly | 7892 | 11 | — |
| keepWithOpts | 7904 | 8 | — |
| refreshSteps | 7915 | 3 | — |
| refreshStepsNow | 7918 | 13 | — |
| vtDec | 7938 | 6 | — |
| vtScale | 7944 | 1 | — |
| vtText | 7945 | 6 | — |
| vtXs | 7952 | 25 | — |
| vtValue | 7979 | 20 | — |
| openValueTable | 7999 | 101 | — |
| detailRows | 8108 | 35 | — |
| openWhole | 8150 | 189 | wholeSeq, wvCancel |
| openDetails | 8339 | 64 | detailSeq, sheetResolve |
| detailGraph | 8404 | 31 | — |
| unitRows | 8436 | 20 | — |
| rowActions | 8456 | 7 | — |
| stepSplit | 9568 | 12 | — |
| stepRaw | 9580 | 22 | — |
| stepFits | 9603 | 2 | — |
| factoredAnswer | 9606 | 1 | — |
| stepJob | 9610 | 16 | — |
| STEP_OPTS | 9627 | 1 | — |
| stepNum | 9628 | 12 | — |
| stepValues | 9640 | 9 | — |
| stepCheck | 9651 | 60 | — |
| stepCheck2 | 9713 | 37 | — |
| openSteps | 9752 | 112 | histPinned, history, sheetResolve, stepSeq |
| historyChanged | 9865 | 7 | — |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| showFromBand | 9907 | 7 | fromBand |
| hideFromBand | 9914 | 1 | fromBand |
| editFromBand | 9915 | 8 | — |
| ANGLE_NAME | 9928 | 1 | — |
| lineOpts | 9929 | 1 | — |
| angleNote | 9930 | 6 | — |
| startHistEdit | 9936 | 26 | histEdit |
| markEditing | 9962 | 1 | — |
| syncLiveRow | 9970 | 59 | — |
| liveCell | 10036 | 41 | liveCellOn, liveComposing |
| fromCell | 10078 | 7 | — |
| caretX | 10087 | 1 | — |
| liveCaret | 10096 | 9 | — |
| liveCellOff | 10105 | 7 | liveCellOn, liveComposing |
| cellSpot | 10115 | 14 | — |
| revealCaret | 10129 | 16 | histPinned |
| queueLive | 10145 | 1 | liveQ |
| endHistEdit | 10150 | 11 | histEdit |
| defName | 10162 | 1 | — |
| escRe | 10163 | 1 | — |
| usesName | 10164 | 1 | — |
| ansUses | 10165 | 1 | — |
| refsAt | 10169 | 1 | — |
| ansGone | 10172 | 7 | — |
| ansIdx | 10180 | 1 | — |
| withAns | 10181 | 9 | — |
| snapEntry | 10193 | 1 | — |
| putEntry | 10194 | 1 | — |
| recalcLine | 10196 | 26 | — |
| editDependents | 10224 | 12 | — |
| isAnsNow | 10239 | 1 | — |
| engineAsHistory | 10240 | 10 | — |
| redrawEntries | 10250 | 9 | — |
| revealHistLine | 10263 | 33 | histPinned, histReveal |
| flashLines | 10297 | 11 | — |
| applyHistEdit | 10309 | 91 | histEdit |
| tapButton | 10401 | 6 | — |
| sheet | 10410 | 17 | sheetResolve |
| closeSheet | 10427 | 9 | sheetResolve |
| confirmSheet | 10436 | 3 | — |
| MOVED | 10457 | 6 | — |
| buildDrawer | 10463 | 21 | — |
| openDrawer | 10484 | 6 | — |
| closeDrawer | 10490 | 8 | — |
| historyActions | 10500 | 12 | — |
| menuAction | 10515 | 24 | — |
| emptyHistoryToast | 10547 | 5 | — |
| clearAllHistory | 10552 | 36 | clearUndo, histNo, history |
| remapRefsOutside | 10589 | 9 | undoText |
| panel | 10602 | 38 | — |
| pinAnswer | 10646 | 64 | — |
| fitTitle | 10713 | 7 | — |
| closePanel | 10721 | 12 | — |

### examples

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| takeNextOpts | 10741 | 1 | nextOpts |
| STARTERS | 10746 | 14 | — |
| runStarter | 10760 | 6 | nextOpts |
| useExample | 10908 | 5 | — |
| openExamples | 10913 | 31 | — |

### catalogs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| loadCatalog | 10947 | 29 | — |
| addRegionCurrency | 10982 | 7 | — |
| catName | 11026 | 1 | — |
| openCatalog | 11161 | 73 | — |
| catalogRow | 11234 | 31 | — |
| functionTemplate | 11267 | 11 | — |
| useItem | 11278 | 5 | — |
| unitText | 11320 | 5 | — |
| loadSugData | 11325 | 7 | sugLoading |
| buildSugData | 11332 | 26 | sugData |
| sugContext | 11360 | 11 | — |
| lookupUnit | 11371 | 15 | — |
| unitsIn | 11388 | 14 | — |
| unitNote | 11402 | 1 | — |
| conversionChips | 11404 | 13 | — |
| nameChips | 11419 | 38 | — |
| unitCategory | 11458 | 4 | — |
| showSuggest | 11462 | 11 | — |
| applySuggest | 11474 | 15 | — |
| ARG_WORDS | 11494 | 40 | — |
| ARG_FUNCS | 11534 | 62 | — |
| argContext | 11601 | 18 | — |
| updateArgHint | 11619 | 31 | ahHidden, ahOpen |
| updateSuggest | 11654 | 12 | sugSeq |

### plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| kindName | 11682 | 1 | — |
| topParts | 11684 | 12 | — |
| topEquals | 11697 | 9 | — |
| lineItems | 11708 | 28 | — |
| equal2dKey | 11740 | 1 | — |
| equal2dFor | 11741 | 9 | — |
| plotItems | 11750 | 7 | — |
| boxKind | 11758 | 1 | — |
| tRange | 11760 | 1 | — |
| sampleCurve | 11762 | 27 | — |
| marchCells | 11791 | 48 | — |
| gridAxis | 11839 | 1 | — |
| computeImplicit | 11841 | 45 | — |
| implicitWindow | 11887 | 8 | — |
| shownExpr | 11898 | 1 | — |
| setItems | 11899 | 25 | — |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| slIsLetter | 11936 | 1 | — |
| sliderLetters | 11938 | 13 | — |
| withSliders | 11952 | 4 | — |
| sliderOf | 11959 | 9 | — |
| sliderSet | 11968 | 5 | — |
| sliderNum | 11974 | 5 | — |
| sliderValues | 11979 | 5 | — |
| sliderShown | 11984 | 1 | — |
| sliderBox | 11987 | 125 | sheetResolve |
| sliderRedraw2d | 12113 | 22 | — |
| sliderGif | 12137 | 39 | — |
| frameWithBand | 12177 | 12 | — |
| closedCurve | 12191 | 6 | — |
| selfCrossings | 12203 | 35 | — |
| crossesItself | 12238 | 38 | — |
| overlapShare | 12279 | 36 | — |
| curvesBoxOf | 12315 | 1 | — |
| curveValue | 12316 | 14 | — |
| curveToolsChanged | 12330 | 23 | — |
| computeCurves | 12353 | 9 | — |
| curvesBox | 12363 | 8 | — |
| drawCurves | 12371 | 19 | — |
| nearestCurvePoint | 12391 | 10 | — |
| openPlot | 12401 | 174 | — |
| openPlotWith | 12583 | 30 | — |
| numValue | 12617 | 4 | — |
| exactText | 12622 | 5 | — |
| applyPending | 12628 | 35 | — |
| compute | 12663 | 84 | — |
| autoView | 12747 | 50 | — |
| ctlRoom | 12798 | 4 | — |
| withoutRoom | 12803 | 5 | — |
| gifRoom | 12809 | 5 | — |
| niceStep | 12814 | 6 | — |
| engineNum | 12821 | 3 | — |
| fmt | 12825 | 7 | — |
| gridValues | 12834 | 8 | — |
| viewOk | 12843 | 4 | — |
| draw | 12847 | 108 | — |
| drawAreaEdges | 12958 | 27 | — |
| shortValue | 12987 | 10 | — |
| zoom | 12997 | 11 | — |
| setupPlotGestures | 13028 | 134 | — |
| showPoint | 13162 | 22 | — |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildCalc2d | 13188 | 42 | — |
| measRound | 13234 | 1 | — |
| measShow | 13235 | 4 | — |
| measAnswer | 13240 | 13 | — |
| measBegin | 13256 | 4 | — |
| measSeen | 13260 | 1 | — |
| buildMeasure2d | 13261 | 14 | — |
| measTap | 13276 | 26 | — |
| calcFunctionsChanged | 13302 | 6 | — |
| drawTangent | 13309 | 14 | — |
| markFeatures | 13324 | 31 | — |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| iOpts | 13365 | 1 | — |
| sampleOpts | 13369 | 1 | — |
| fullTurn | 13370 | 1 | — |
| subXY | 13372 | 6 | — |
| absBars | 13381 | 10 | — |
| recipSqrt | 13392 | 10 | — |
| symText | 13403 | 6 | — |
| exactIntegral | 13414 | 22 | — |
| sumVector | 13438 | 8 | — |
| tsIntegral | 13451 | 19 | — |
| tsResult | 13472 | 7 | — |
| trustedDigits | 13479 | 1 | — |
| gkParts | 13486 | 13 | — |
| tsAnnulus | 13505 | 18 | — |
| tsDisk | 13523 | 1 | — |
| roundIntegrand | 13525 | 11 | — |
| simpsonRect | 13538 | 27 | — |
| fmtV | 13565 | 1 | — |
| bestValue | 13567 | 4 | — |
| sumValues | 13572 | 13 | — |
| shownValue | 13585 | 1 | — |
| valueShown | 13593 | 1 | — |
| exactForm | 13595 | 6 | — |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| simpleIn | 13614 | 22 | — |
| realSamples | 13637 | 5 | — |
| nonRealAt | 13643 | 5 | — |
| realEdge | 13650 | 16 | — |
| realIntervals | 13669 | 25 | — |
| intersectParts | 13695 | 8 | — |
| realParts | 13707 | 12 | — |
| rangeNums | 13720 | 6 | — |
| partsText | 13727 | 1 | — |
| realNote | 13728 | 2 | — |
| noRealText | 13730 | 1 | — |
| infiniteText | 13731 | 1 | — |
| symInfo | 13737 | 14 | — |
| curveLength | 13754 | 24 | — |
| computeLength | 13781 | 61 | — |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildArea2d | 13848 | 56 | — |
| syncAreaBox | 13905 | 8 | — |
| setAreaOpen | 13915 | 11 | — |
| revToggled | 13928 | 11 | — |
| revFailed | 13947 | 6 | — |
| revLit | 13953 | 1 | — |
| revTo3d | 13954 | 25 | — |
| revHint | 13981 | 5 | — |
| revReady | 13988 | 7 | — |
| buildShapes | 13999 | 27 | — |
| buildShapes2d | 14026 | 1 | — |
| drawShape2d | 14029 | 10 | — |
| areaFunctionsChanged | 14040 | 19 | — |
| areaG | 14059 | 1 | — |
| areaGExpr | 14060 | 1 | — |
| areaTyped | 14064 | 1 | — |
| areaPairChanged | 14065 | 64 | — |
| areaEdgeMoved | 14132 | 16 | — |
| findCrossings | 14150 | 32 | — |
| niceNumber | 14184 | 14 | — |
| short | 14198 | 1 | — |
| numberPart | 14200 | 4 | — |
| splitRoots | 14205 | 8 | — |
| computeArea | 14216 | 9 | — |
| areaKey | 14226 | 4 | — |
| showAreaMode | 14230 | 7 | — |
| setAreaMode | 14237 | 11 | — |
| revealArea | 14249 | 9 | — |
| computeAreaOnly | 14259 | 72 | — |
| numberPartVec | 14331 | 1 | — |
| seriesY | 14334 | 11 | — |
| drawArea | 14345 | 88 | — |
| fmtK | 14434 | 5 | — |
| revState | 14440 | 4 | — |
| revUndoable | 14444 | 12 | — |
| revRestore | 14456 | 7 | — |
| revOpen | 14464 | 1 | — |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| revParen | 14483 | 1 | — |
| revMinus | 14484 | 1 | — |
| revPretty | 14486 | 1 | — |
| revArc | 14489 | 8 | — |
| revAt | 14498 | 1 | — |
| revSolve | 14501 | 8 | — |
| revCuts | 14513 | 33 | — |
| revSamplesOf | 14547 | 6 | — |
| revPieces | 14554 | 5 | — |
| revIntegral | 14562 | 19 | — |
| revConst | 14582 | 5 | — |
| revSolid | 14592 | 3 | — |
| revWashers | 14596 | 54 | — |
| pieceCuts | 14651 | 1 | — |
| revShells | 14653 | 137 | — |
| revSymmetric | 14791 | 13 | — |
| computeSections | 14818 | 76 | — |
| buildRevolution | 14897 | 139 | — |
| revPappus | 15039 | 30 | — |
| revRow | 15071 | 11 | — |
| revShow | 15084 | 4 | — |
| revCurves | 15100 | 1 | — |
| canTurn | 15101 | 1 | — |
| noFnReason | 15103 | 11 | — |
| syncCurveMode | 15115 | 11 | — |
| curveSolidExprs | 15128 | 6 | — |
| radValue | 15135 | 4 | — |
| radText | 15139 | 5 | — |
| curveSolidShape | 15150 | 204 | — |
| curveEnd | 15356 | 16 | — |
| computeCurveSolid | 15373 | 163 | iRad |
| curveSurfRows | 15539 | 18 | — |
| noSurfText | 15557 | 1 | — |
| halfAngleSpeed | 15560 | 22 | — |
| halfAnglePieces | 15584 | 18 | — |
| curveSpeed | 15604 | 5 | — |
| drawCurveSolid | 15611 | 23 | — |
| curveSolid3d | 15636 | 11 | — |
| curveSolidModel | 15649 | 64 | — |
| computeRevolution | 15715 | 111 | — |
| drawRevAxis | 15828 | 28 | — |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| partialOf | 15863 | 13 | — |
| buildPartial3d | 15876 | 29 | — |
| partialSurfacesChanged | 15905 | 8 | — |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SHAPES3D | 15927 | 1 | — |
| shapeTo3d | 15929 | 7 | — |
| buildVolume3d | 15936 | 141 | — |
| volumeAuto | 16079 | 10 | — |
| volumeAndSurface | 16091 | 5 | — |
| drawSphere | 16098 | 25 | — |
| clearVolume | 16124 | 8 | — |
| setVolumeShade | 16134 | 14 | — |
| solidNow | 16156 | 7 | — |
| showSolidValues | 16163 | 17 | — |
| solidRefresh | 16181 | 4 | — |
| closeVolumeBox | 16186 | 6 | — |
| volumeSurfacesChanged | 16193 | 30 | — |
| volumeSetup | 16224 | 10 | — |
| realRegion | 16244 | 9 | — |
| findRealRegion | 16253 | 58 | — |
| signChanges | 16312 | 9 | — |
| polar | 16321 | 1 | — |
| regionExpr | 16324 | 6 | — |
| regionNumeric | 16332 | 10 | — |
| regionDigits | 16343 | 1 | — |
| regionExact | 16349 | 1 | — |
| regionIntegral | 16352 | 9 | — |
| aboutValue | 16362 | 1 | — |
| computeVolume | 16365 | 32 | — |
| encOffer | 16400 | 9 | — |
| computeSurface | 16411 | 64 | — |
| encD | 16498 | 1 | — |
| encGrid | 16500 | 5 | — |
| encParts | 16506 | 22 | — |
| encEdge | 16530 | 14 | — |
| nearSimples | 16545 | 12 | — |
| nearSimple | 16557 | 1 | — |
| shiftSq | 16559 | 1 | — |
| encValues | 16561 | 1 | — |
| encRound | 16563 | 39 | — |
| encRect | 16604 | 33 | — |
| encSum | 16639 | 28 | — |
| encNumeric | 16669 | 6 | — |
| encText | 16676 | 12 | — |
| encExpr | 16690 | 13 | — |
| encIntegral | 16705 | 20 | — |
| encRegion | 16728 | 34 | — |
| computeEnclosed | 16763 | 72 | — |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| AND_WORD | 16852 | 1 | — |
| CUS_DEF | 16853 | 2 | — |
| parseIneqs | 16867 | 16 | — |
| cusP | 16884 | 1 | — |
| customRegion | 16886 | 97 | — |
| ineqPieces | 16985 | 69 | — |
| tsGrid | 17057 | 17 | — |
| TS_T | 17074 | 1 | — |
| TS_W | 17074 | 1 | — |
| pieceExpr | 17076 | 7 | — |
| pieceGrid | 17083 | 14 | — |
| pieceText | 17098 | 7 | — |
| cusBest | 17106 | 4 | — |
| cusIntegral | 17112 | 32 | — |
| cusGridIntegral | 17146 | 9 | — |
| cusShade | 17156 | 10 | — |
| computeCustom | 17167 | 80 | — |
| encFits | 17251 | 1 | — |
| plotExprs | 17257 | 17 | — |
| plotNote | 17275 | 12 | — |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| sampleExprs | 17348 | 1 | — |
| thumbContext | 17350 | 8 | — |
| thumbCurve | 17359 | 25 | — |
| thumb2d | 17384 | 29 | — |
| thumb3d | 17415 | 65 | — |
| buildSamples | 17481 | 17 | — |
| seeGraphFrom | 17501 | 13 | — |
| drawSample2d | 17514 | 4 | — |
| lnum | 17525 | 1 | — |
| lessonDot | 17526 | 6 | — |
| fact | 17532 | 1 | — |
| lessonKey | 17582 | 1 | — |
| drawLesson2d | 17583 | 5 | — |
| lessonUpdate | 17589 | 23 | — |
| lessonKeep | 17613 | 9 | — |
| drawSample3d | 17622 | 18 | — |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| VIEWS3D | 17653 | 6 | — |
| resetView3d | 17660 | 1 | — |
| endTurn3d | 17663 | 6 | — |
| setView3d | 17670 | 17 | — |
| closeViewMenu3d | 17688 | 4 | — |
| toggleViewMenu3d | 17692 | 13 | — |
| viridis | 17707 | 5 | — |
| hexRgb | 17712 | 1 | — |
| build3d | 17713 | 174 | — |
| zRange3d | 17888 | 11 | — |
| openPlot3dWith | 17901 | 49 | — |
| endRev3d | 17951 | 6 | — |
| showBack3d | 17959 | 9 | — |
| openSolid3d | 17975 | 32 | — |
| showModel3d | 18009 | 16 | — |
| realHost | 18027 | 1 | — |
| syncRealRow | 18028 | 5 | — |
| loadReal | 18034 | 5 | realLoading |
| realMesh | 18041 | 11 | — |
| realTexts | 18053 | 5 | — |
| openReal | 18058 | 11 | — |
| realArrived | 18073 | 18 | realLast |
| syncSecRow | 18092 | 16 | — |
| syncSeeRow | 18113 | 47 | — |
| seeSomething | 18163 | 10 | — |
| labText | 18174 | 1 | — |
| levelStep | 18177 | 1 | — |
| syncLevelRow | 18178 | 9 | — |
| setLevel3d | 18189 | 13 | — |
| modelValuesChanged | 18204 | 4 | — |
| startFill | 18209 | 17 | — |
| endModel3d | 18228 | 13 | — |
| nearLevel3d | 18243 | 16 | — |
| DIG_KINDS | 18272 | 1 | — |
| DIG_DEF | 18274 | 1 | — |
| digEngineMax | 18276 | 1 | — |
| digits | 18278 | 9 | — |
| digitsGroupChanged | 18288 | 1 | — |
| digSpecPic | 18292 | 5 | — |
| digRound | 18299 | 29 | — |
| digText | 18329 | 8 | — |
| digPic | 18338 | 1 | — |
| geoKind | 18340 | 1 | — |
| csvNum | 18342 | 1 | — |
| digitsChanged | 18346 | 8 | — |
| digitsGroupRows | 18358 | 79 | — |
| points3dData | 18438 | 7 | — |
| sliderRedraw3d | 18447 | 15 | — |
| frame3d | 18463 | 7 | — |
| compute3d | 18470 | 161 | — |
| legend3d | 18634 | 22 | — |
| joinedSolid | 18661 | 25 | — |
| mirroredPairs | 18690 | 18 | — |
| meetMirrored | 18711 | 11 | — |
| withPairs | 18723 | 10 | — |
| solidColors | 18736 | 5 | — |
| refineClips | 18749 | 56 | — |
| batchOf | 18809 | 1 | — |
| rimJobs | 18812 | 12 | — |
| specRims | 18841 | 73 | — |
| guessRims | 18919 | 25 | — |
| refineRims | 18950 | 35 | — |
| refineMirrored | 18992 | 38 | — |
| keepEqual3d | 19038 | 4 | — |
| keepRims3d | 19045 | 6 | — |
| rimsKept | 19051 | 9 | — |
| setEqual3d | 19060 | 5 | — |
| equal3dNow | 19065 | 6 | — |
| clearMark3d | 19071 | 1 | — |
| zoom3d | 19072 | 1 | — |
| requestDraw3d | 19073 | 1 | — |
| cssRgb | 19077 | 1 | — |
| mixRgb | 19078 | 1 | — |
| hslRgb | 19079 | 4 | — |
| volumeColor | 19087 | 31 | — |
| triBuf | 19139 | 12 | — |
| lampMap | 19163 | 50 | — |
| lampLit | 19220 | 28 | — |
| boxBlur | 19250 | 16 | — |
| floorShadow | 19281 | 23 | — |
| lampInBox | 19305 | 4 | — |
| floorLayer | 19312 | 54 | — |
| smoothStep | 19367 | 1 | — |
| surfacePaint | 19374 | 177 | — |
| matLook | 19585 | 9 | — |
| gl3dGroups | 19604 | 41 | — |
| gl3dWanted | 19647 | 1 | — |
| devFlag | 19650 | 1 | — |
| gl3dReady | 19651 | 1 | — |
| gl3dHide | 19653 | 1 | — |
| techBadgeText | 19657 | 6 | — |
| techBadge3d | 19663 | 14 | — |
| gl3dInit | 19778 | 47 | — |
| gl3dPeelTargets | 19826 | 11 | — |
| gl3dPaint | 19846 | 133 | — |
| parabolaSlope | 19981 | 9 | — |
| gridNormals | 19994 | 41 | — |
| rimModel | 20051 | 101 | — |
| liquidMesh | 20172 | 161 | — |
| rasterTri | 20337 | 34 | — |
| liquidPaint | 20380 | 195 | EXPT |
| startGrow | 20580 | 21 | — |
| showAngle3d | 20601 | 1 | — |
| setAngle3d | 20603 | 8 | — |
| shadowCrossFade | 20614 | 13 | — |
| turnShadow | 20633 | 16 | — |
| newMesh | 20664 | 1 | — |
| pp | 20666 | 1 | — |
| lineSeg | 20669 | 5 | — |
| curveSeg | 20676 | 8 | — |
| arcSeg | 20686 | 5 | — |
| earClip | 20693 | 32 | — |
| revolve | 20731 | 39 | — |
| profileOutline | 20771 | 7 | — |
| scaleMesh | 20779 | 5 | — |
| extrude | 20786 | 30 | — |
| rgbCss | 20816 | 1 | — |
| modelColors | 20818 | 5 | — |
| headPts | 20825 | 5 | — |
| pfSimplify | 20842 | 14 | — |
| profileModel | 20856 | 67 | — |
| shapeModel | 20931 | 110 | — |
| tankModel | 21046 | 69 | — |
| standingLiquid | 21116 | 26 | — |
| lyingLiquid | 21145 | 50 | — |
| meshToTris | 21198 | 20 | — |
| glassPaint | 21223 | 58 | — |
| seamPath | 21282 | 9 | — |
| modelOverlay | 21294 | 251 | — |
| modelData | 21546 | 4 | — |
| draw3d | 21550 | 782 | — |
| buildMeasure3d | 22333 | 13 | — |
| measTap3d | 22346 | 21 | — |
| pick3d | 22367 | 25 | — |
| setup3dGestures | 22398 | 102 | — |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| HEAD_TYPES | 22618 | 1 | — |
| HEAD_MORE | 22619 | 1 | — |
| headGeo | 22621 | 8 | — |
| glPiece | 22630 | 1 | — |
| glSum | 22631 | 1 | — |
| circleSeg | 22633 | 1 | — |
| headVolume | 22636 | 1 | — |
| headStanding | 22637 | 6 | — |
| headLying | 22643 | 10 | — |
| headTank | 22654 | 1 | — |
| headTankV | 22655 | 13 | — |
| headTankTop | 22668 | 1 | — |
| headSizes | 22701 | 12 | — |
| headRow | 22713 | 19 | — |
| tankHeadPic | 22733 | 19 | — |
| tankPic | 22756 | 22 | — |
| gaussLegendre | 22780 | 17 | — |
| ellipsoidAreaNum | 22801 | 13 | — |
| ellipsoidArea | 22816 | 13 | — |
| tankTop | 22836 | 1 | — |
| geoValue | 22861 | 7 | — |
| geoSizeProblem | 22871 | 22 | — |
| geoProblem | 22894 | 26 | — |
| openShapes | 22923 | 512 | — |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| PF_EX | 23444 | 5 | — |
| PF_ROWS200 | 23450 | 1 | — |
| pfPoints | 23452 | 16 | — |
| pfShape | 23469 | 57 | — |
| pfExact | 23527 | 2 | — |
| pfDensity | 23530 | 12 | — |
| openProfileTool | 23542 | 186 | — |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| shareApi | 23735 | 1 | — |
| legendWords | 23738 | 1 | — |
| shareMark | 23741 | 1 | — |
| shareFull | 23742 | 1 | — |
| graphPng | 23743 | 25 | — |
| drawMark | 23769 | 5 | — |
| wrapText | 23776 | 12 | — |
| cardCanvas | 23788 | 8 | — |
| answerPng | 23797 | 19 | — |
| tablePng | 23817 | 22 | — |
| shareData | 23840 | 6 | — |
| shareGraph2d | 23846 | 4 | — |
| shareGraph3d | 23850 | 16 | sheetResolve |
| gif3d | 23869 | 35 | — |
| gifEncode | 23907 | 43 | — |
| gifLzw | 23951 | 18 | — |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stlShow | 23985 | 1 | — |
| meshNew | 23987 | 1 | — |
| meshPt | 23988 | 6 | — |
| meshTri | 23994 | 1 | — |
| meshRevolve | 23996 | 10 | — |
| meshLoft | 24008 | 12 | — |
| meshDone | 24021 | 12 | — |
| meshVolume | 24033 | 9 | — |
| meshCheck | 24044 | 18 | — |
| stlText | 24063 | 12 | — |
| polySimplify | 24076 | 20 | — |
| stlSamples | 24098 | 5 | — |
| stlAt | 24105 | 11 | — |
| stlGrid | 24117 | 1 | — |
| stlMeridians | 24122 | 44 | — |
| stlSections | 24167 | 25 | — |
| stlProfilePoly | 24195 | 13 | — |
| stlBuild | 24210 | 35 | — |
| openStlSheet | 24247 | 55 | savingWhat, sheetResolve |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSections | 24315 | 208 | — |
| showSphere | 24524 | 8 | — |

### user definitions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| userDefs | 24545 | 14 | — |
| noteNames | 24560 | 10 | — |
| defineAgain | 24572 | 20 | — |
| openDefs | 24592 | 148 | — |
| updateVarsBtn | 24741 | 7 | — |
| invalidateCatalogs | 24749 | 15 | sugData, sugLoading |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtTime | 24767 | 9 | — |
| openRates | 24776 | 27 | ratesTime |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| histFiltered | 24810 | 1 | — |
| openHistSearch | 24817 | 11 | histQuery |
| closeHistSearch | 24828 | 10 | histQuery |
| filterHistory | 24838 | 16 | — |
| openHistSelect | 24873 | 15 | histSel, selLast |
| closeHistSelect | 24888 | 11 | histSel, selSeq |
| toggleSelected | 24899 | 10 | selLast |
| selectRange | 24910 | 10 | selLast |
| updateSelected | 24920 | 33 | selSeq |
| answerNumber | 24956 | 12 | — |
| valueNumber | 24969 | 5 | — |
| numbersOf | 24976 | 12 | — |
| selMore | 24988 | 29 | — |
| numbersTo | 25018 | 5 | — |
| copySelected | 25023 | 6 | — |
| sheetNumber | 25034 | 4 | — |
| tableAnswer | 25038 | 10 | — |
| tableExpr | 25051 | 5 | — |
| copySelectedTable | 25056 | 24 | — |
| promptSheet | 25081 | 19 | sheetResolve |

### memory keys

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildMemRow | 25106 | 12 | — |
| showMemory | 25118 | 4 | — |
| memOp | 25122 | 16 | memory |

### what is new

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statsWith | 25169 | 6 | — |
| NEWS | 25178 | 11 | — |
| tryTextbook | 25190 | 5 | — |
| closeNews | 25197 | 1 | newsCard |
| showNews | 25198 | 20 | newsCard, newsShown |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| DIGIT_SCREENS | 25233 | 19 | — |
| inGroup | 25256 | 1 | — |
| digitScreen | 25257 | 1 | — |
| digitsChosen | 25260 | 10 | — |
| digitsIsChanged | 25271 | 1 | — |
| digitsMax | 25273 | 4 | — |
| regionCurrency | 25302 | 9 | — |
| currencyDecimals | 25312 | 4 | — |
| MONEY | 25317 | 1 | moneyCur |
| roundDigits | 25326 | 48 | — |
| jsDigits | 25376 | 1 | — |
| groupedNum | 25378 | 12 | — |
| digitsRule | 25394 | 6 | — |
| digitsMark | 25403 | 1 | digitsSeen |
| fmtDigits | 25411 | 9 | — |
| fmtDigitsDec | 25423 | 9 | — |
| shownBefore | 25435 | 14 | — |
| seenExact | 25451 | 1 | — |
| rowDigits | 25454 | 1 | — |
| decimalsOf | 25460 | 5 | — |
| digitsPrecision | 25469 | 9 | — |
| shownRule | 25479 | 5 | — |
| digitsText | 25490 | 21 | — |
| digitsAuto | 25513 | 21 | — |
| digitsDesc | 25534 | 1 | — |
| digitsNow | 25535 | 13 | — |
| digitsClearAll | 25549 | 4 | — |
| screenDigitsChanged | 25555 | 5 | — |
| digitsButton | 25561 | 11 | — |
| digitsSheet | 25576 | 93 | sheetResolve |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtNum | 25676 | 8 | — |
| boxNum | 25696 | 3 | — |
| decOf | 25704 | 3 | — |
| decAlign | 25707 | 1 | — |
| decAdd | 25708 | 1 | — |
| decMul | 25709 | 1 | — |
| decNeg | 25710 | 1 | — |
| decCmp | 25711 | 1 | — |
| decDivText | 25714 | 7 | — |
| decText | 25723 | 6 | — |
| decShown | 25729 | 1 | — |
| nfKey | 25734 | 1 | — |
| nfOf | 25735 | 1 | — |
| swapNumFmt | 25736 | 7 | — |
| numBox | 25745 | 1 | — |
| boxReading | 25750 | 9 | — |
| plainNum | 25760 | 1 | — |
| convertBox | 25767 | 23 | — |
| boxLines | 25791 | 1 | — |
| heldBox | 25794 | 12 | — |
| toolSaved | 25811 | 18 | — |
| exprNum | 25834 | 1 | — |
| exprIn | 25835 | 1 | — |
| fmtMoney | 25840 | 1 | — |
| coreMoney | 25843 | 1 | — |
| moneyStepText | 25845 | 1 | — |
| moneyScale | 25846 | 1 | — |
| numFmtTools | 25857 | 19 | — |
| simpleTool | 25876 | 209 | — |
| showTable | 26087 | 15 | — |
| saveTableCsv | 26103 | 17 | savingWhat |
| ROUNDING | 26129 | 1 | — |
| unitWord | 26130 | 1 | — |
| unitButtons | 26134 | 9 | — |
| addUnit | 26146 | 12 | — |
| openPriceTool | 26160 | 61 | — |
| openPercentTool | 26222 | 25 | — |
| openUnitPriceTool | 26251 | 66 | — |
| splitExact | 26325 | 13 | — |
| openSplitTool | 26338 | 32 | — |
| openLoanTool | 26371 | 60 | — |
| yearLabel | 26434 | 1 | — |
| openSavingsTool | 26436 | 30 | — |
| investLine | 26472 | 4 | — |
| priceAuto | 26479 | 1 | — |
| money | 26481 | 1 | — |
| signed | 26482 | 1 | — |
| shares | 26483 | 1 | — |
| floorMoneyE | 26485 | 1 | — |
| floorMoney | 26486 | 1 | — |
| feeOf | 26488 | 8 | — |
| countExact | 26500 | 6 | — |
| shareCount | 26506 | 1 | — |
| countRatio | 26509 | 1 | — |
| countMsg | 26510 | 1 | — |
| openPnlTool | 26514 | 52 | — |
| buyLine | 26568 | 9 | — |
| buyLines | 26577 | 9 | — |
| openAvgCostTool | 26587 | 84 | — |
| openMarginTool | 26677 | 66 | — |
| openPosSizeTool | 26745 | 41 | — |
| openYieldTool | 26788 | 68 | — |
| openCarryTool | 26857 | 33 | — |
| fxRate | 26894 | 6 | — |
| openFxStockTool | 26900 | 50 | — |
| eraOf | 26954 | 4 | — |
| isToday | 26961 | 1 | — |
| parseDate | 26963 | 20 | — |
| dayNum | 26983 | 1 | — |
| fromDay | 26984 | 1 | — |
| WEEK | 26985 | 1 | — |
| dateText | 26987 | 1 | — |
| dateIn | 26990 | 1 | — |
| openDateTool | 26991 | 45 | — |
| parseHM | 27037 | 15 | — |
| hmText | 27052 | 1 | — |
| ampm12 | 27056 | 5 | — |
| ampm12Ask | 27062 | 6 | — |
| openTimeTool | 27068 | 38 | — |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fuelTo | 27114 | 1 | — |
| fuelFrom | 27115 | 1 | — |
| CONV_KINDS | 27118 | 6 | — |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statTableOk | 27137 | 2 | — |
| STAT_EX | 27139 | 5 | — |
| statNum | 27145 | 12 | — |
| statNumAll | 27160 | 5 | — |
| statVal | 27167 | 9 | — |
| statPlain | 27181 | 14 | — |
| statTextTo | 27200 | 10 | — |
| statsTextsTo | 27212 | 10 | — |
| statsAmbiguous | 27223 | 10 | — |
| statCsvRows | 27237 | 14 | — |
| statMedian | 27251 | 1 | — |
| statSum | 27255 | 5 | — |
| statOne | 27261 | 17 | — |
| allSame | 27281 | 1 | — |
| statLine | 27284 | 17 | — |
| statR2 | 27303 | 10 | — |
| statModels | 27314 | 104 | — |
| NOTE_EX | 27433 | 5 | — |
| noteExpand | 27443 | 14 | — |
| slipKey | 27485 | 1 | — |
| notePasteRead | 27487 | 155 | — |
| importDecode | 27657 | 16 | — |
| importCsvRows | 27674 | 18 | — |
| noteOwnTable | 27695 | 7 | — |
| importParse | 27703 | 33 | — |
| importFailText | 27736 | 9 | — |
| messageSheet | 27747 | 12 | sheetResolve |
| importArrived | 27762 | 73 | statImport |
| openImportFile | 27837 | 17 | importPicker |
| noteRenumber | 27862 | 1 | — |
| NOTE_TABLE_EX | 27868 | 2 | — |
| noteWord | 27871 | 1 | — |
| noteUses | 27873 | 9 | — |
| openNotesTool | 27882 | 643 | savingWhat, statImport |
| statLgamma | 28530 | 9 | — |
| DISTS | 28540 | 7 | — |
| distCheck | 28549 | 7 | — |
| distPdf | 28557 | 14 | — |
| distMoments | 28572 | 7 | — |
| distRange | 28579 | 8 | — |
| distExpr | 28590 | 9 | — |
| distDiscreteQuantile | 28607 | 41 | — |
| binomExactAtLeast | 28650 | 27 | — |
| chartCanvas | 28678 | 15 | — |
| niceTicks | 28694 | 8 | — |
| tickNum | 28702 | 1 | — |
| binStep | 28706 | 10 | — |
| statPoly | 28717 | 20 | — |
| STAT_CURVE_SHORT | 28738 | 1 | — |
| fitLocked | 28740 | 1 | — |
| openStatsTool | 28741 | 681 | sheetResolve, statImport, statsFmtTo |
| openConverter | 29422 | 157 | — |

### tools

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| toolNorm | 29785 | 1 | — |
| toolMatches | 29786 | 6 | — |
| toolTexts | 29797 | 13 | toolTextsLoading |
| loadIT | 29811 | 1 | — |
| loadIT0 | 29812 | 11 | itLoading |
| toolMoment | 29828 | 1 | — |
| toolCopy | 29829 | 1 | — |
| toolKeep | 29830 | 1 | — |
| toolMemo | 29832 | 1 | — |
| toolMemoTable | 29833 | 1 | — |
| itApi | 29834 | 8 | — |
| loadCAD | 29844 | 1 | — |
| loadCAD0 | 29845 | 6 | cadLoading |
| cadApi | 29851 | 12 | — |
| openCAD | 29863 | 4 | — |
| pickCad | 29869 | 20 | cadPicker |
| cadTool | 29894 | 8 | — |
| cadArrived | 29902 | 26 | cadSeq |
| loadAR | 29930 | 1 | — |
| loadAR0 | 29931 | 5 | arLoading |
| arApi | 29938 | 7 | arDrawnLast |
| openAR | 29945 | 3 | — |
| loadTech | 29950 | 5 | techLoading |
| jsonOf | 29955 | 1 | — |
| techApi | 29956 | 23 | — |
| openTech | 29979 | 3 | — |
| addToolLine | 29984 | 11 | histPinned, history |
| openToolLine | 29995 | 1 | — |
| itKindOf | 30000 | 10 | — |
| itWork | 30010 | 4 | — |
| itPreview | 30015 | 8 | itSeq |
| itCommit | 30023 | 6 | — |
| updateItBand | 30032 | 16 | itBand, itBandKind |
| openIT | 30048 | 3 | — |
| useTool | 30051 | 11 | — |
| toolRow | 30062 | 5 | — |
| openTools | 30067 | 34 | — |
| PH_CATS | 30110 | 2 | — |
| PV | 30113 | 23 | — |
| PHYS | 30138 | 144 | — |
| sigDigits | 30283 | 8 | — |
| sigRound | 30293 | 13 | — |
| unitShow | 30307 | 1 | — |
| supNum | 30308 | 1 | — |
| unitDim | 30311 | 8 | — |
| physValue | 30321 | 11 | — |
| physParse | 30333 | 6 | — |
| physSolve | 30340 | 40 | — |
| openPhysicsTool | 30380 | 185 | — |
| PR_UNITS | 30573 | 1 | — |
| PR_LEVELS | 30574 | 1 | — |
| prRng | 30577 | 5 | — |
| prGcd | 30582 | 1 | — |
| prQ | 30583 | 1 | — |
| prQtext | 30584 | 1 | — |
| prPoly | 30587 | 9 | — |
| prMake | 30597 | 75 | — |
| prSteps | 30673 | 1 | — |
| prAsk | 30674 | 6 | — |
| prAnswer | 30681 | 8 | — |
| prParts | 30690 | 7 | — |
| prJudge | 30698 | 23 | — |
| prHint | 30722 | 11 | — |
| prRedo | 30733 | 1 | — |
| prRedoAdd | 30734 | 1 | — |
| prRedoDel | 30735 | 1 | — |
| PR_IT_UNITS | 30739 | 2 | — |
| prIsIT | 30741 | 1 | — |
| prSub | 30742 | 1 | — |
| prGroup4 | 30743 | 1 | — |
| prMakeIT | 30744 | 76 | — |
| prAskIT | 30820 | 26 | — |
| prAnswerIT | 30846 | 12 | — |
| prJudgeIT | 30858 | 18 | — |
| prHintIT | 30877 | 25 | — |
| IT_FIELDS | 30905 | 32 | — |
| itGoName | 31053 | 6 | — |
| itGo | 31059 | 4 | — |
| itIndexInto | 31064 | 23 | — |
| openITIndex | 31087 | 12 | — |
| prPrintPage | 31101 | 13 | — |
| prPrint | 31114 | 10 | prLastPrint |
| openPracticeTool | 31124 | 107 | — |
| LEARN_CARDS | 31234 | 74 | — |
| LEARN_LEVELS | 31318 | 1 | — |
| cardOf | 31327 | 1 | — |
| levelName | 31328 | 1 | — |
| openLearn | 31329 | 29 | — |
| cardGraph | 31359 | 34 | — |
| cardExample | 31394 | 18 | — |
| cardSection | 31412 | 1 | — |
| openCard | 31414 | 34 | — |
| autoArgs | 31449 | 10 | — |
| openAutoCard | 31459 | 27 | — |
| keyWhere | 31490 | 8 | — |
| howShown | 31498 | 1 | — |
| howGo | 31499 | 1 | — |
| howRow | 31500 | 9 | — |
| cardForLine | 31510 | 24 | — |
| cardKeys | 31535 | 1 | — |
| cardHow | 31540 | 7 | — |
| lsE | 31548 | 1 | — |
| lsS | 31549 | 1 | — |
| lessonFill | 31560 | 10 | — |
| prHow | 31571 | 1 | — |
| unitSheet | 31574 | 10 | — |
| newestLine | 31587 | 1 | — |
| openToolId | 31588 | 1 | — |
| open3dTry | 31589 | 7 | — |
| needLine | 31596 | 1 | — |
| APP_CARDS | 31597 | 36 | — |
| openAppCard | 31633 | 9 | — |
| ownFormulas | 31652 | 4 | — |
| openAreaTool | 31657 | 7 | — |
| openRevolutionTool | 31665 | 7 | — |

### lists

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| listTabs | 31677 | 8 | — |
| openLists | 31685 | 6 | — |
| recalcWithDigits | 31695 | 38 | — |

### result actions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| beforeNote | 31748 | 2 | — |
| copyActs | 31750 | 1 | — |
| valueSheet | 31751 | 6 | — |
| resultSheet | 31759 | 12 | — |
| shownToEngine | 31773 | 7 | — |
| keepResult | 31785 | 36 | histPinned, history |

### settings

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSettings | 31935 | 198 | S, lastSaved |
| settingsChanged | 32133 | 31 | groupShown, mathShown, page, page2, wrapShown |
| updateChips | 32166 | 10 | — |
| fitBar | 32180 | 8 | — |
| setPrecisionNow | 32191 | 10 | — |
| precisionSheet | 32202 | 14 | — |
| cycle | 32216 | 7 | — |

### about

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| rateApp | 32242 | 5 | — |
| shareApp | 32248 | 6 | — |
| sendFeedback | 32256 | 9 | — |
| openAbout | 32265 | 51 | — |
| loadLicenses | 32317 | 10 | — |
| openLicenses | 32327 | 26 | — |

### Pro

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| proPrompt | 32360 | 36 | sheetResolve |
| termsNotice | 32397 | 5 | — |
| openTerms | 32405 | 1 | — |
| cautionLine | 32411 | 4 | — |
| joinSentences | 32416 | 4 | — |
| PRO_FIXED | 32421 | 7 | — |
| PRO_PHOTO_LANG | 32433 | 1 | — |
| PRO_LINE | 32435 | 24 | — |
| PRO_INFO | 32460 | 32 | — |
| proFeatures | 32496 | 7 | — |
| proIco | 32526 | 6 | — |
| freeFeatures | 32533 | 6 | — |
| openPro | 32539 | 7 | — |
| proStrip | 32550 | 18 | — |
| fillPro | 32568 | 78 | — |
| buyPro | 32646 | 4 | — |
| restorePro | 32650 | 5 | — |
| proChanged | 32656 | 11 | PRO |

### export

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| historyCsv | 32671 | 30 | — |
| plainNumber | 32702 | 5 | — |
| clearHistImport | 32715 | 4 | histImport |
| importHistory | 32719 | 6 | histImport |
| fitFormOk | 32739 | 1 | — |
| histArith | 32740 | 15 | — |
| histValueOk | 32755 | 1 | — |
| histDec | 32763 | 1 | — |
| histKindCell | 32767 | 1 | — |
| histSolFits | 32773 | 7 | — |
| histValueFits | 32782 | 13 | — |
| histToolFromFile | 32799 | 15 | — |
| histKeyExpr | 32815 | 1 | — |
| histFromComma | 32817 | 7 | — |
| histFromFile | 32828 | 6 | — |
| histExprFromFile | 32837 | 4 | — |
| histMinute | 32843 | 1 | — |
| histFileSame | 32856 | 21 | — |
| histAnswerKey | 32880 | 6 | — |
| histSameLine | 32886 | 7 | — |
| renumberRead | 32897 | 12 | histNo |
| histTimeFromFile | 32910 | 6 | — |
| parseHistoryFile | 32917 | 65 | — |
| readHistoryFile | 32982 | 64 | histPinned, history |
| exportHistory | 33046 | 15 | — |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| quickApi | 33067 | 5 | — |
| quickLabels | 33072 | 7 | — |
| syncWidget | 33080 | 9 | widgetSent |
| syncQuick | 33090 | 5 | — |
| quickRow | 33096 | 6 | — |
| quickMatches | 33105 | 5 | — |
| openQuickSheet | 33123 | 29 | sheetResolve |
| quickSteps | 33153 | 22 | sheetResolve |
| quickAnswer | 33176 | 7 | — |
| fileSaved | 33183 | 14 | savingWhat |

### back/pause

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| RESET_PARTS | 33218 | 7 | — |
| resetKeys | 33229 | 14 | — |
| resetSheet | 33243 | 23 | sheetResolve |
| undoKept | 33268 | 12 | — |
| undoReady | 33282 | 4 | — |
| UNDO_FULL | 33286 | 2 | — |
| ENGINE_WAIT | 33288 | 1 | — |
| undoAfterFailure | 33291 | 7 | — |
| resetAll | 33298 | 29 | histNo, history |
| deleteUserDefs | 33328 | 5 | — |
| putBackDefs | 33334 | 10 | — |
| resetUndo | 33344 | 20 | — |
| BACKUP_PARTS | 33404 | 7 | — |
| backupPartOf | 33413 | 9 | — |
| plainObj | 33422 | 1 | — |
| nameOk | 33424 | 1 | — |
| textOk | 33425 | 1 | — |
| defVarOk | 33426 | 1 | — |
| defFuncOk | 33427 | 1 | — |
| backupValue | 33429 | 38 | — |
| backupCheck | 33470 | 45 | — |
| utf8Size | 33517 | 10 | — |
| megabytes | 33527 | 1 | — |
| groupedInt | 33528 | 1 | — |
| backupOver | 33530 | 35 | — |
| backupData | 33566 | 23 | — |
| backupExport | 33589 | 35 | savingWhat |
| backupSaved | 33625 | 12 | — |
| backupImportPick | 33639 | 18 | backupPicker |
| backupFailText | 33657 | 13 | — |
| backupArrived | 33671 | 7 | — |
| backupSheet | 33679 | 25 | sheetResolve |
| backupApply | 33705 | 45 | — |
| closeBackupTip | 33754 | 1 | backupTip |
| maybeBackupTip | 33755 | 21 | backupTip |

### boot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SKINS | 33788 | 3 | — |
| activeSkin | 33791 | 1 | — |
| skinFace | 33793 | 6 | — |
| openSettingAt | 33800 | 8 | — |
| openThemes | 33809 | 5 | — |
| closeSkinTip | 33819 | 1 | skinTip |
| maybeSkinTip | 33820 | 21 | skinTip |
| tellBars | 33844 | 8 | barsTold |
| applyKeyHints | 33854 | 7 | — |
| addKeyHint | 33862 | 4 | — |
| syncKeyHints | 33866 | 6 | — |
| fitKeyHints | 33874 | 13 | — |
| applyTheme | 33888 | 23 | appearanceTold, skinShown |
| autoUpdateRates | 33919 | 17 | ratesTime |
| localizeStatic | 33943 | 20 | — |
| chooseLanguage | 33966 | 5 | — |
| langAutoLabel | 33972 | 5 | — |
| langAutoNote | 33977 | 1 | — |
| setLanguage | 33978 | 25 | — |
| boot | 34027 | 28 | — |
| startupMark | 34060 | 8 | — |
| startEngine | 34068 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime |
