# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,118、ページの関数の一番上の関数 1,488、共有の変数（let）140。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 |
|---|---|---|---|
| draw3d | 21540 | 782 | 3D plot |
| openStatsTool | 28734 | 681 | statistics (1.12.0, C4) |
| openNotesTool | 27875 | 643 | statistics (1.12.0, C4) |
| openShapes | 22913 | 512 | shapes: area, length, volume |
| modelOverlay | 21284 | 251 | 3D plot |
| commitWork | 4668 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |
| simpleTool | 25869 | 209 | everyday calculations (1.12.0, C1) |
| openSections | 24305 | 208 | volume from measured values (1.11.0) |
| curveSolidShape | 15140 | 204 | solids of revolution (2D graph, 1.11.0) |
| openSettings | 31928 | 198 | settings |
| liquidPaint | 20370 | 195 | 3D plot |
| openWhole | 8140 | 189 | next steps and details (1.15.0) |
| openProfileTool | 23532 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) |
| openPhysicsTool | 30373 | 185 | tools |
| surfacePaint | 19364 | 177 | 3D plot |
| openPlot | 12391 | 174 | sliders (1.15.0) |
| build3d | 17703 | 174 | 3D plot |
| computeCurveSolid | 15363 | 163 | solids of revolution (2D graph, 1.11.0) |
| compute3d | 18460 | 161 | 3D plot |
| liquidMesh | 20162 | 161 | 3D plot |
| openConverter | 29415 | 157 | statistics (1.12.0, C4) |
| notePasteRead | 27480 | 155 | statistics (1.12.0, C4) |
| openDefs | 24582 | 148 | user definitions |
| PHYS | 30131 | 144 | tools |
| buildVolume3d | 15926 | 141 | volume (3D graph) |
| buildRevolution | 14887 | 139 | solids of revolution (2D graph, 1.11.0) |
| revShells | 14643 | 137 | solids of revolution (2D graph, 1.11.0) |
| setupPlotGestures | 13018 | 134 | sliders (1.15.0) |
| gl3dPaint | 19836 | 133 | 3D plot |
| casTry | 4136 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10399 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1279 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| history | 1160 | 73 | 9 | addToolLine, clearAllHistory, commitWork, historyMenu, keepResult, openSteps, readHistoryFile, resetAll, undoPasteToHistory |
| editTarget | 2227 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26095 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1178 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9871 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1286 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1733 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1968 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24756 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7309 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2192 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24862 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27753 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1283 | 43 | 2 | keepLine, releaseKept |
| histSel | 1259 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1288 | 7 | 2 | liveCell, liveCellOff |
| page | 1568 | 7 | 2 | setPage, settingsChanged |
| sugData | 11284 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33746 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1259 | 4 | 2 | closeNews, showNews |
| fromBand | 1289 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 441 | 3 | 2 | ansAgain, ansBack |
| committing | 4645 | 3 | 2 | commit, commitWork |
| skinTip | 33811 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1259 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1288 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1359 | 2 | 2 | autoFold, foldKeys |
| stopping | 4645 | 2 | 2 | commit, commitWork |
| refitT | 562 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 624 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1259 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1287 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4645 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10730 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11284 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11284 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32705 | 1 | 2 | clearHistImport, importHistory |
| S | 594 | 79 | 1 | openSettings |
| NF | 664 | 46 | 1 | applyNumFmt |
| commaMode | 664 | 36 | 1 | applyNumFmt |
| engineReady | 2740 | 11 | 1 | startEngine |
| ansNos | 1194 | 8 | 1 | setAnsNos |
| PRO | 810 | 6 | 1 | proChanged |
| keysFolded | 1777 | 6 | 1 | foldKeys |
| dualKeys | 1733 | 5 | 1 | applyDualKeys |
| histTouching | 1302 | 4 | 1 | histTouchEnd |
| rpnKeys | 1686 | 4 | 1 | buildKeypad |
| digitsSeen | 25392 | 4 | 1 | digitsMark |
| histReveal | 1292 | 3 | 1 | revealHistLine |
| pinch | 1419 | 3 | 1 | bindPinch |
| olderJob | 7309 | 3 | 1 | renderHistory |
| engineName | 32225 | 3 | 1 | startEngine |
| toastTimer | 282 | 2 | 1 | toast |
| ansFromPage | 451 | 2 | 1 | setAnsFromPage |
| memory | 1261 | 2 | 1 | memOp |
| liveRes | 1287 | 2 | 1 | showPreview |
| progEl | 1905 | 2 | 1 | progBand |
| previewTimer | 2740 | 2 | 1 | exprChanged |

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
| histLineCheck | 1166 | 1 | — |
| numberLines | 1179 | 6 | histNo |
| ansSkip | 1193 | 1 | — |
| setAnsNos | 1202 | 4 | ansNos |
| ansOf | 1208 | 13 | — |
| ansFollowHistory | 1223 | 12 | — |
| ansNowIndex | 1236 | 6 | — |
| saveHistoryNow | 1249 | 1 | — |
| trimHistory | 1252 | 6 | — |
| clip | 1264 | 1 | — |

### elements

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stickEnd | 1313 | 6 | histStickT |
| histToEnd | 1319 | 1 | — |
| histUser | 1320 | 1 | — |
| pinHistHere | 1321 | 1 | histPinned |
| markHistScrolled | 1347 | 4 | histScrolled |
| autoFold | 1362 | 10 | autoFolded |
| keysBackAtEnd | 1373 | 5 | histPinned, histStickTill, histStickY |
| histTouchEnd | 1395 | 1 | histDragged, histFlingTill, histTouching, histUserTill |
| keepHistEnd | 1401 | 5 | — |
| pinchBusy | 1420 | 1 | — |
| pinchApply | 1423 | 9 | — |
| freezeLong | 1436 | 9 | — |
| thawLong | 1445 | 1 | — |
| bindPinch | 1446 | 26 | pinch, pinchDone, pinchTipTimer |
| varText | 1554 | 1 | — |
| makeKey | 1593 | 43 | — |
| bindPress | 1639 | 26 | — |
| openVarPop | 1668 | 14 | — |
| closeVarPop | 1682 | 1 | — |
| buildKeypad | 1687 | 41 | naturalRow, rpnKeys |
| applyDualKeys | 1735 | 17 | dualKeys, page2 |
| compactKeys | 1758 | 1 | — |
| applyCompactKeys | 1759 | 12 | — |
| foldKeys | 1778 | 16 | autoFolded, keysFolded |
| bindKeySwipes | 1794 | 35 | — |
| setPage | 1829 | 13 | page, page2 |
| renderPage | 1842 | 13 | — |
| updateToolbar | 1855 | 9 | — |
| progOn | 1875 | 1 | — |
| progDigitOk | 1876 | 4 | — |
| progType | 1881 | 7 | — |
| progInt | 1889 | 5 | — |
| progParts | 1894 | 11 | — |
| progBand | 1906 | 10 | progEl |
| progSave | 1916 | 1 | — |
| rpnClean | 1932 | 9 | — |
| rpnItem | 1942 | 8 | — |
| rpnLine | 1951 | 1 | — |
| rpnFill | 1953 | 6 | — |
| rpnRenumber | 1960 | 7 | — |
| rpnAllowed | 1967 | 1 | — |
| rpnSave | 1969 | 1 | — |
| rpnSnap | 1970 | 1 | — |
| rpnKey | 1974 | 7 | — |
| rpnArg | 1984 | 14 | — |
| rpnWork | 2001 | 8 | commitUnc |
| histEditing | 2011 | 1 | — |
| rpnTake | 2012 | 15 | — |
| rpnOp | 2027 | 25 | rpnBusy |
| rpnEnter | 2052 | 11 | rpnBusy |
| rpnSwap | 2063 | 11 | rpnBusy |
| rpnDrop | 2074 | 6 | — |
| rpnUndo | 2080 | 7 | — |
| rpnShown | 2091 | 12 | — |
| rpnPaint | 2104 | 29 | rpnEl |
| openProgKeys | 2135 | 6 | — |
| progRefresh | 2142 | 5 | progLast |
| progPaint | 2147 | 37 | progSeq |
| offerUndo | 2193 | 5 | undoText |
| dropUndo | 2198 | 5 | undoText |
| setExpr | 2216 | 8 | — |
| tgt | 2228 | 1 | — |
| targetChanged | 2229 | 1 | — |
| boxSelected | 2231 | 1 | — |
| insert | 2232 | 32 | — |
| naturalKey | 2269 | 17 | — |
| naturalMove | 2288 | 11 | — |
| mlOn | 2306 | 1 | — |
| mlLoad | 2307 | 10 | — |
| mlSetup | 2318 | 29 | — |
| mlTakeFocus | 2347 | 1 | — |
| mlFromField | 2350 | 12 | — |
| mlChanged | 2363 | 12 | — |
| mlTidy | 2378 | 5 | — |
| mlWords | 2384 | 5 | — |
| mlTeX | 2394 | 15 | — |
| mlInsert | 2410 | 11 | — |
| mlAction | 2422 | 9 | — |
| action | 2431 | 86 | — |
| toggleKeyboard | 2518 | 12 | kbdMinH, kbdW |
| fitText | 2631 | 14 | — |
| autosize | 2645 | 19 | — |
| wrapScroll | 2667 | 7 | — |
| wrapWidth | 2674 | 15 | — |
| revealX | 2689 | 15 | — |
| focusExpr | 2704 | 10 | — |
| normalizeJa | 2718 | 7 | — |
| normalizeExpr | 2725 | 5 | — |
| normalizeField | 2730 | 7 | — |
| noteField | 2747 | 9 | — |
| stepField | 2756 | 13 | — |
| syncTyping | 2771 | 1 | — |
| exprChanged | 2772 | 19 | livePending, previewTimer |
| withoutOpenTo | 2793 | 1 | — |
| updateMathView | 2797 | 29 | — |
| sameAsNotation | 2827 | 8 | — |
| mathMarks | 2838 | 9 | — |
| naturalSource | 2850 | 8 | — |
| revealAt | 2858 | 10 | — |
| revealIn | 2869 | 5 | — |
| inputNotes | 2903 | 72 | — |
| withNotes | 2976 | 10 | — |
| previewFor | 2988 | 26 | — |
| runPreview | 3014 | 32 | previewAgain, previewBusy |
| displayText | 3052 | 16 | — |
| shownText | 3069 | 6 | — |
| displayResult | 3075 | 6 | — |
| copyResultText | 3083 | 5 | — |
| latexOf | 3091 | 31 | — |
| unitsTeX | 3125 | 20 | — |
| ungroupText | 3147 | 6 | — |
| copyDisplayResult | 3153 | 4 | — |
| resultText | 3157 | 4 | — |
| splitMatrices | 3168 | 40 | — |
| supText | 3221 | 1 | — |
| topApprox | 3223 | 13 | — |
| resultLines | 3237 | 7 | — |
| hasUnits | 3245 | 1 | — |
| noEndZeros | 3250 | 7 | — |
| numberNodes | 3260 | 41 | — |
| plainInto | 3302 | 13 | — |
| groupText | 3321 | 14 | — |
| mathWords | 3339 | 62 | mathWordsMade |
| mathInto | 3403 | 8 | — |
| mjLoad | 3417 | 18 | — |
| mjRedraw | 3437 | 37 | mjChain |
| resultLine | 3474 | 7 | — |
| showResult | 3481 | 20 | — |
| fitLines | 3503 | 27 | — |
| mathResult | 3536 | 5 | — |
| isMisplaced | 3671 | 1 | — |
| ignoredNote | 3672 | 6 | — |
| endsOpen | 3679 | 1 | — |
| localMessage | 3680 | 11 | — |
| sayable | 3699 | 1 | — |
| POLE | 3700 | 1 | — |
| UNDEFINED | 3701 | 1 | — |
| typedCall | 3703 | 11 | — |
| TOO_LARGE | 3714 | 1 | — |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| casOn | 3727 | 1 | — |
| casKind | 3728 | 15 | — |
| casRuleForm | 3747 | 11 | — |
| casUnsolved | 3759 | 7 | — |
| casApproxOnly | 3769 | 6 | — |
| casAntiOdd | 3779 | 10 | — |
| casHint | 3791 | 13 | — |
| casLoad | 3805 | 5 | casLoading |
| CAS_FAIL | 3810 | 9 | — |
| casFailText | 3821 | 1 | — |
| casPlain | 3828 | 1 | — |
| casShownPlain | 3829 | 1 | — |
| casPlainReply | 3834 | 6 | — |
| casSame | 3841 | 5 | — |
| casNum | 3862 | 6 | — |
| casClose | 3870 | 5 | — |
| ckVerdict | 3875 | 1 | — |
| listOf | 3876 | 1 | — |
| casCheck | 3877 | 107 | — |
| casBoolNum | 3985 | 5 | — |
| casDefinite | 3995 | 46 | — |
| casPoleFail | 4047 | 28 | — |
| casSidesFail | 4079 | 23 | — |
| topSplit | 4103 | 9 | — |
| casAngled | 4118 | 1 | — |
| giacPairExact | 4124 | 12 | — |
| casTry | 4136 | 130 | casUsed |
| withGiac | 4271 | 19 | — |
| undoneMessage | 4290 | 63 | — |
| topArgs | 4354 | 10 | — |
| engineForm | 4368 | 75 | — |
| exactAgain | 4454 | 11 | — |
| fixIntegral | 4465 | 31 | — |
| QUANTITY | 4502 | 15 | — |
| quantityName | 4517 | 1 | — |
| dimText | 4519 | 12 | — |
| mismatchNote | 4531 | 4 | — |
| showUnitLine | 4536 | 25 | — |
| showPreview | 4569 | 8 | livePending, liveRes |
| squashExpr | 4581 | 1 | — |
| sameAsTyped | 4582 | 1 | — |
| showPreviewIn | 4583 | 32 | — |
| inchHint | 4618 | 7 | — |
| inchNote | 4625 | 11 | — |
| cutMessage | 4637 | 6 | — |
| commit | 4656 | 12 | committing, stopping |
| commitWork | 4668 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, history, olderLeft, stopping |
| keptOpts | 4916 | 1 | — |
| keptStale | 4917 | 1 | — |
| keptGoesOn | 4919 | 1 | — |
| flashRecorded | 4923 | 7 | flashTimer |
| keepLine | 4930 | 40 | kept, sugSeq, tapMarks |
| keptFit | 4974 | 19 | — |
| releaseKept | 4995 | 31 | kept |
| keptCut | 5031 | 47 | — |
| keptStillNewest | 5079 | 5 | — |
| refreshDefined | 5100 | 8 | defCount |
| saveArgs | 5110 | 16 | — |
| definitionMade | 5126 | 27 | — |
| setInput | 5154 | 8 | — |
| ansResolved | 5168 | 13 | — |
| ansAgain | 5186 | 22 | ansLater |
| announce | 5231 | 7 | — |
| formBoxes | 5264 | 1 | — |
| cfRow | 5266 | 1 | — |
| cfCol | 5267 | 1 | — |
| cfOp | 5268 | 1 | — |
| cfBig | 5269 | 1 | — |
| cfT | 5270 | 1 | — |
| cfLbl | 5271 | 1 | — |
| textWidth | 5371 | 1 | — |
| cfTeX | 5373 | 1 | — |
| renderTeX | 5374 | 4 | — |
| scanBox | 5382 | 11 | — |
| boxText | 5394 | 5 | — |
| isName | 5399 | 1 | — |
| asUnknown | 5402 | 5 | — |
| formUnknown | 5410 | 1 | — |
| formDefinedVar | 5412 | 9 | — |
| formVar | 5422 | 5 | — |
| formValue | 5427 | 10 | — |
| eqNames | 5438 | 4 | — |
| countEq | 5442 | 1 | — |
| formProblems | 5444 | 36 | — |
| formMissing | 5481 | 9 | — |
| openForm | 5491 | 121 | editTarget |
| makeFormBox | 5612 | 47 | editTarget |
| parseMatrix | 5674 | 24 | — |
| matrixLayout | 5698 | 50 | — |
| saveMatrixCells | 5748 | 3 | — |
| buildMatrixGrid | 5752 | 34 | editTarget |
| cellPos | 5787 | 7 | — |
| showCellPos | 5794 | 5 | — |
| matrixExpr | 5799 | 26 | — |
| equationsLayout | 5827 | 10 | — |
| saveEqCells | 5837 | 1 | — |
| buildEquations | 5838 | 34 | editTarget |
| eqHint | 5872 | 2 | — |
| removeEquation | 5874 | 10 | — |
| eqVarNames | 5885 | 6 | — |
| eqSide | 5892 | 5 | — |
| solveExpr | 5897 | 13 | — |
| matrixProblem | 5911 | 4 | — |
| closeForm | 5915 | 11 | editTarget |
| formNext | 5927 | 4 | — |
| focusBox | 5934 | 8 | editTarget |
| formMove | 5943 | 11 | — |
| formEnter | 5957 | 17 | — |
| formChanged | 5974 | 63 | — |
| revealResult | 6041 | 14 | — |
| formInsert | 6056 | 17 | — |
| formCalculate | 6073 | 16 | editTarget |
| formSnapshot | 6098 | 8 | — |
| formRestore | 6106 | 8 | — |
| formRemember | 6115 | 19 | — |
| keepDraft | 6137 | 5 | — |
| updateFormBar | 6142 | 5 | — |
| formStep | 6148 | 14 | — |
| formClear | 6162 | 10 | editTarget |
| formMenu | 6173 | 23 | — |
| matrixCells | 6197 | 10 | — |
| setMatrixCells | 6207 | 12 | editTarget |
| matrixEdit | 6220 | 8 | — |
| pastedDecimals | 6237 | 6 | — |
| pasteValue | 6245 | 6 | — |
| ungroupPasted | 6253 | 10 | — |
| pastedValues | 6264 | 11 | — |
| pasteChoice | 6275 | 48 | — |
| pastedExpr | 6330 | 8 | — |
| pasteToHistory | 6338 | 26 | — |
| undoPasteToHistory | 6364 | 27 | history |
| parseBlock | 6391 | 17 | — |
| formPaste | 6408 | 42 | — |
| splitTop | 6452 | 11 | — |
| formFromExpr | 6463 | 41 | — |
| markFaultyBox | 6506 | 8 | — |
| hasX | 6520 | 1 | — |
| hasVar | 6521 | 1 | — |
| r6 | 6522 | 1 | — |
| eqVars | 6523 | 4 | — |
| formGraphable | 6527 | 19 | — |
| resultNumbers | 6547 | 9 | — |
| around | 6556 | 1 | — |
| pairText | 6557 | 1 | — |
| formGraph | 6558 | 83 | — |
| plotMatrixRows | 6642 | 11 | — |
| plotSystem | 6654 | 15 | — |
| matrixRows | 6680 | 15 | — |
| graphRoute | 6695 | 32 | — |
| graphOf | 6727 | 23 | — |
| graphLabel | 6751 | 2 | — |
| plottable | 6758 | 3 | — |
| updateNextBox | 6767 | 1 | — |
| beforeClose | 6769 | 4 | — |
| selectBox | 6775 | 17 | — |
| firstPart | 6794 | 5 | — |
| lineRefs | 6806 | 1 | — |
| expandLineRefs | 6807 | 20 | — |
| expandHistRefs | 6829 | 16 | — |
| insertText | 6848 | 7 | — |
| wrapValue | 6855 | 12 | — |
| shownRoundNote | 6869 | 7 | — |
| roundHowText | 6877 | 5 | — |
| legacyInsertText | 6883 | 20 | — |
| approxDecimal | 6908 | 4 | — |
| halfUlp | 6913 | 5 | — |
| applyUnc | 6920 | 9 | — |
| settlePM | 6932 | 24 | — |
| settleUnc | 6960 | 14 | — |
| pmRight | 6991 | 21 | — |
| NUM_APPROXED | 7012 | 1 | — |
| lossKind | 7013 | 14 | — |
| decNoEndZeros | 7028 | 1 | — |
| lossFound | 7031 | 17 | — |
| settleLoss | 7050 | 39 | — |
| lossPreview | 7091 | 6 | — |
| decParts | 7098 | 6 | — |
| sigDigits | 7105 | 1 | — |
| roundSig | 7107 | 12 | — |
| decAgree | 7120 | 7 | — |
| curPrecision | 7128 | 1 | — |
| ansPrecision | 7132 | 1 | — |
| ansBack | 7148 | 10 | ansLater |
| hpGet | 7162 | 1 | — |
| bigDecimal | 7164 | 3 | — |
| shownDecimal | 7168 | 5 | — |
| refApprox | 7174 | 10 | — |
| refineRefs | 7188 | 19 | — |
| endsWithValue | 7219 | 11 | — |
| startsWithValue | 7231 | 6 | — |
| isFunctionName | 7237 | 4 | — |
| insertResult | 7242 | 32 | tapRef |
| addTapMark | 7276 | 9 | — |
| dropTapMark | 7285 | 1 | tapMarks |
| pruneTapMarks | 7287 | 6 | tapMarks |
| tapMarkOf | 7293 | 1 | — |
| paintTapMark | 7294 | 8 | — |
| paintTapMarks | 7302 | 1 | — |
| renderHistory | 7310 | 39 | histPinned, olderJob, olderLeft |
| drawOlderLater | 7349 | 4 | — |
| drawOlder | 7353 | 14 | olderLeft |
| drawAllOlder | 7368 | 1 | — |
| prettyExpr | 7372 | 12 | — |
| historyItem | 7385 | 52 | — |
| fitResultBox | 7439 | 21 | — |
| fitMatrices | 7465 | 16 | — |
| oneItems | 7486 | 1 | — |
| oneLinesOff | 7487 | 1 | — |
| oneLineMay | 7488 | 11 | — |
| oneLines | 7499 | 14 | — |
| edgeFade | 7515 | 6 | — |
| fadeSel | 7525 | 1 | — |
| fadesIn | 7526 | 6 | — |
| dropStrayClick | 7539 | 9 | — |
| bindLongPress | 7548 | 22 | — |
| placeNumbers | 7574 | 45 | numQ |
| lineFsMax | 7625 | 1 | — |
| lineFsApply | 7626 | 8 | — |
| lineSizeSheet | 7634 | 32 | sheetResolve |
| historyMenu | 7666 | 89 | history |
| functionOfX | 7758 | 8 | — |
| outerParens | 7767 | 9 | — |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| nextSteps | 7786 | 57 | — |
| moneyOf | 7845 | 7 | — |
| toolWith | 7855 | 9 | — |
| convertWith | 7865 | 13 | — |
| runStep | 7878 | 4 | — |
| runStepOnly | 7882 | 11 | — |
| keepWithOpts | 7894 | 8 | — |
| refreshSteps | 7905 | 3 | — |
| refreshStepsNow | 7908 | 13 | — |
| vtDec | 7928 | 6 | — |
| vtScale | 7934 | 1 | — |
| vtText | 7935 | 6 | — |
| vtXs | 7942 | 25 | — |
| vtValue | 7969 | 20 | — |
| openValueTable | 7989 | 101 | — |
| detailRows | 8098 | 35 | — |
| openWhole | 8140 | 189 | wholeSeq, wvCancel |
| openDetails | 8329 | 64 | detailSeq, sheetResolve |
| detailGraph | 8394 | 31 | — |
| unitRows | 8426 | 20 | — |
| rowActions | 8446 | 7 | — |
| stepSplit | 9558 | 12 | — |
| stepRaw | 9570 | 22 | — |
| stepFits | 9593 | 2 | — |
| factoredAnswer | 9596 | 1 | — |
| stepJob | 9600 | 16 | — |
| STEP_OPTS | 9617 | 1 | — |
| stepNum | 9618 | 12 | — |
| stepValues | 9630 | 9 | — |
| stepCheck | 9641 | 60 | — |
| stepCheck2 | 9703 | 37 | — |
| openSteps | 9742 | 112 | histPinned, history, sheetResolve, stepSeq |
| historyChanged | 9855 | 7 | — |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| showFromBand | 9897 | 7 | fromBand |
| hideFromBand | 9904 | 1 | fromBand |
| editFromBand | 9905 | 8 | — |
| ANGLE_NAME | 9918 | 1 | — |
| lineOpts | 9919 | 1 | — |
| angleNote | 9920 | 6 | — |
| startHistEdit | 9926 | 26 | histEdit |
| markEditing | 9952 | 1 | — |
| syncLiveRow | 9960 | 59 | — |
| liveCell | 10026 | 41 | liveCellOn, liveComposing |
| fromCell | 10068 | 7 | — |
| caretX | 10077 | 1 | — |
| liveCaret | 10086 | 9 | — |
| liveCellOff | 10095 | 7 | liveCellOn, liveComposing |
| cellSpot | 10105 | 14 | — |
| revealCaret | 10119 | 16 | histPinned |
| queueLive | 10135 | 1 | liveQ |
| endHistEdit | 10140 | 11 | histEdit |
| defName | 10152 | 1 | — |
| escRe | 10153 | 1 | — |
| usesName | 10154 | 1 | — |
| ansUses | 10155 | 1 | — |
| refsAt | 10159 | 1 | — |
| ansGone | 10162 | 7 | — |
| ansIdx | 10170 | 1 | — |
| withAns | 10171 | 9 | — |
| snapEntry | 10183 | 1 | — |
| putEntry | 10184 | 1 | — |
| recalcLine | 10186 | 26 | — |
| editDependents | 10214 | 12 | — |
| isAnsNow | 10229 | 1 | — |
| engineAsHistory | 10230 | 10 | — |
| redrawEntries | 10240 | 9 | — |
| revealHistLine | 10253 | 33 | histPinned, histReveal |
| flashLines | 10287 | 11 | — |
| applyHistEdit | 10299 | 91 | histEdit |
| tapButton | 10391 | 6 | — |
| sheet | 10400 | 17 | sheetResolve |
| closeSheet | 10417 | 9 | sheetResolve |
| confirmSheet | 10426 | 3 | — |
| MOVED | 10447 | 6 | — |
| buildDrawer | 10453 | 21 | — |
| openDrawer | 10474 | 6 | — |
| closeDrawer | 10480 | 8 | — |
| historyActions | 10490 | 12 | — |
| menuAction | 10505 | 24 | — |
| emptyHistoryToast | 10537 | 5 | — |
| clearAllHistory | 10542 | 36 | clearUndo, histNo, history |
| remapRefsOutside | 10579 | 9 | undoText |
| panel | 10592 | 38 | — |
| pinAnswer | 10636 | 64 | — |
| fitTitle | 10703 | 7 | — |
| closePanel | 10711 | 12 | — |

### examples

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| takeNextOpts | 10731 | 1 | nextOpts |
| STARTERS | 10736 | 14 | — |
| runStarter | 10750 | 6 | nextOpts |
| useExample | 10898 | 5 | — |
| openExamples | 10903 | 31 | — |

### catalogs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| loadCatalog | 10937 | 29 | — |
| addRegionCurrency | 10972 | 7 | — |
| catName | 11016 | 1 | — |
| openCatalog | 11151 | 73 | — |
| catalogRow | 11224 | 31 | — |
| functionTemplate | 11257 | 11 | — |
| useItem | 11268 | 5 | — |
| unitText | 11310 | 5 | — |
| loadSugData | 11315 | 7 | sugLoading |
| buildSugData | 11322 | 26 | sugData |
| sugContext | 11350 | 11 | — |
| lookupUnit | 11361 | 15 | — |
| unitsIn | 11378 | 14 | — |
| unitNote | 11392 | 1 | — |
| conversionChips | 11394 | 13 | — |
| nameChips | 11409 | 38 | — |
| unitCategory | 11448 | 4 | — |
| showSuggest | 11452 | 11 | — |
| applySuggest | 11464 | 15 | — |
| ARG_WORDS | 11484 | 40 | — |
| ARG_FUNCS | 11524 | 62 | — |
| argContext | 11591 | 18 | — |
| updateArgHint | 11609 | 31 | ahHidden, ahOpen |
| updateSuggest | 11644 | 12 | sugSeq |

### plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| kindName | 11672 | 1 | — |
| topParts | 11674 | 12 | — |
| topEquals | 11687 | 9 | — |
| lineItems | 11698 | 28 | — |
| equal2dKey | 11730 | 1 | — |
| equal2dFor | 11731 | 9 | — |
| plotItems | 11740 | 7 | — |
| boxKind | 11748 | 1 | — |
| tRange | 11750 | 1 | — |
| sampleCurve | 11752 | 27 | — |
| marchCells | 11781 | 48 | — |
| gridAxis | 11829 | 1 | — |
| computeImplicit | 11831 | 45 | — |
| implicitWindow | 11877 | 8 | — |
| shownExpr | 11888 | 1 | — |
| setItems | 11889 | 25 | — |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| slIsLetter | 11926 | 1 | — |
| sliderLetters | 11928 | 13 | — |
| withSliders | 11942 | 4 | — |
| sliderOf | 11949 | 9 | — |
| sliderSet | 11958 | 5 | — |
| sliderNum | 11964 | 5 | — |
| sliderValues | 11969 | 5 | — |
| sliderShown | 11974 | 1 | — |
| sliderBox | 11977 | 125 | sheetResolve |
| sliderRedraw2d | 12103 | 22 | — |
| sliderGif | 12127 | 39 | — |
| frameWithBand | 12167 | 12 | — |
| closedCurve | 12181 | 6 | — |
| selfCrossings | 12193 | 35 | — |
| crossesItself | 12228 | 38 | — |
| overlapShare | 12269 | 36 | — |
| curvesBoxOf | 12305 | 1 | — |
| curveValue | 12306 | 14 | — |
| curveToolsChanged | 12320 | 23 | — |
| computeCurves | 12343 | 9 | — |
| curvesBox | 12353 | 8 | — |
| drawCurves | 12361 | 19 | — |
| nearestCurvePoint | 12381 | 10 | — |
| openPlot | 12391 | 174 | — |
| openPlotWith | 12573 | 30 | — |
| numValue | 12607 | 4 | — |
| exactText | 12612 | 5 | — |
| applyPending | 12618 | 35 | — |
| compute | 12653 | 84 | — |
| autoView | 12737 | 50 | — |
| ctlRoom | 12788 | 4 | — |
| withoutRoom | 12793 | 5 | — |
| gifRoom | 12799 | 5 | — |
| niceStep | 12804 | 6 | — |
| engineNum | 12811 | 3 | — |
| fmt | 12815 | 7 | — |
| gridValues | 12824 | 8 | — |
| viewOk | 12833 | 4 | — |
| draw | 12837 | 108 | — |
| drawAreaEdges | 12948 | 27 | — |
| shortValue | 12977 | 10 | — |
| zoom | 12987 | 11 | — |
| setupPlotGestures | 13018 | 134 | — |
| showPoint | 13152 | 22 | — |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildCalc2d | 13178 | 42 | — |
| measRound | 13224 | 1 | — |
| measShow | 13225 | 4 | — |
| measAnswer | 13230 | 13 | — |
| measBegin | 13246 | 4 | — |
| measSeen | 13250 | 1 | — |
| buildMeasure2d | 13251 | 14 | — |
| measTap | 13266 | 26 | — |
| calcFunctionsChanged | 13292 | 6 | — |
| drawTangent | 13299 | 14 | — |
| markFeatures | 13314 | 31 | — |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| iOpts | 13355 | 1 | — |
| sampleOpts | 13359 | 1 | — |
| fullTurn | 13360 | 1 | — |
| subXY | 13362 | 6 | — |
| absBars | 13371 | 10 | — |
| recipSqrt | 13382 | 10 | — |
| symText | 13393 | 6 | — |
| exactIntegral | 13404 | 22 | — |
| sumVector | 13428 | 8 | — |
| tsIntegral | 13441 | 19 | — |
| tsResult | 13462 | 7 | — |
| trustedDigits | 13469 | 1 | — |
| gkParts | 13476 | 13 | — |
| tsAnnulus | 13495 | 18 | — |
| tsDisk | 13513 | 1 | — |
| roundIntegrand | 13515 | 11 | — |
| simpsonRect | 13528 | 27 | — |
| fmtV | 13555 | 1 | — |
| bestValue | 13557 | 4 | — |
| sumValues | 13562 | 13 | — |
| shownValue | 13575 | 1 | — |
| valueShown | 13583 | 1 | — |
| exactForm | 13585 | 6 | — |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| simpleIn | 13604 | 22 | — |
| realSamples | 13627 | 5 | — |
| nonRealAt | 13633 | 5 | — |
| realEdge | 13640 | 16 | — |
| realIntervals | 13659 | 25 | — |
| intersectParts | 13685 | 8 | — |
| realParts | 13697 | 12 | — |
| rangeNums | 13710 | 6 | — |
| partsText | 13717 | 1 | — |
| realNote | 13718 | 2 | — |
| noRealText | 13720 | 1 | — |
| infiniteText | 13721 | 1 | — |
| symInfo | 13727 | 14 | — |
| curveLength | 13744 | 24 | — |
| computeLength | 13771 | 61 | — |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildArea2d | 13838 | 56 | — |
| syncAreaBox | 13895 | 8 | — |
| setAreaOpen | 13905 | 11 | — |
| revToggled | 13918 | 11 | — |
| revFailed | 13937 | 6 | — |
| revLit | 13943 | 1 | — |
| revTo3d | 13944 | 25 | — |
| revHint | 13971 | 5 | — |
| revReady | 13978 | 7 | — |
| buildShapes | 13989 | 27 | — |
| buildShapes2d | 14016 | 1 | — |
| drawShape2d | 14019 | 10 | — |
| areaFunctionsChanged | 14030 | 19 | — |
| areaG | 14049 | 1 | — |
| areaGExpr | 14050 | 1 | — |
| areaTyped | 14054 | 1 | — |
| areaPairChanged | 14055 | 64 | — |
| areaEdgeMoved | 14122 | 16 | — |
| findCrossings | 14140 | 32 | — |
| niceNumber | 14174 | 14 | — |
| short | 14188 | 1 | — |
| numberPart | 14190 | 4 | — |
| splitRoots | 14195 | 8 | — |
| computeArea | 14206 | 9 | — |
| areaKey | 14216 | 4 | — |
| showAreaMode | 14220 | 7 | — |
| setAreaMode | 14227 | 11 | — |
| revealArea | 14239 | 9 | — |
| computeAreaOnly | 14249 | 72 | — |
| numberPartVec | 14321 | 1 | — |
| seriesY | 14324 | 11 | — |
| drawArea | 14335 | 88 | — |
| fmtK | 14424 | 5 | — |
| revState | 14430 | 4 | — |
| revUndoable | 14434 | 12 | — |
| revRestore | 14446 | 7 | — |
| revOpen | 14454 | 1 | — |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| revParen | 14473 | 1 | — |
| revMinus | 14474 | 1 | — |
| revPretty | 14476 | 1 | — |
| revArc | 14479 | 8 | — |
| revAt | 14488 | 1 | — |
| revSolve | 14491 | 8 | — |
| revCuts | 14503 | 33 | — |
| revSamplesOf | 14537 | 6 | — |
| revPieces | 14544 | 5 | — |
| revIntegral | 14552 | 19 | — |
| revConst | 14572 | 5 | — |
| revSolid | 14582 | 3 | — |
| revWashers | 14586 | 54 | — |
| pieceCuts | 14641 | 1 | — |
| revShells | 14643 | 137 | — |
| revSymmetric | 14781 | 13 | — |
| computeSections | 14808 | 76 | — |
| buildRevolution | 14887 | 139 | — |
| revPappus | 15029 | 30 | — |
| revRow | 15061 | 11 | — |
| revShow | 15074 | 4 | — |
| revCurves | 15090 | 1 | — |
| canTurn | 15091 | 1 | — |
| noFnReason | 15093 | 11 | — |
| syncCurveMode | 15105 | 11 | — |
| curveSolidExprs | 15118 | 6 | — |
| radValue | 15125 | 4 | — |
| radText | 15129 | 5 | — |
| curveSolidShape | 15140 | 204 | — |
| curveEnd | 15346 | 16 | — |
| computeCurveSolid | 15363 | 163 | iRad |
| curveSurfRows | 15529 | 18 | — |
| noSurfText | 15547 | 1 | — |
| halfAngleSpeed | 15550 | 22 | — |
| halfAnglePieces | 15574 | 18 | — |
| curveSpeed | 15594 | 5 | — |
| drawCurveSolid | 15601 | 23 | — |
| curveSolid3d | 15626 | 11 | — |
| curveSolidModel | 15639 | 64 | — |
| computeRevolution | 15705 | 111 | — |
| drawRevAxis | 15818 | 28 | — |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| partialOf | 15853 | 13 | — |
| buildPartial3d | 15866 | 29 | — |
| partialSurfacesChanged | 15895 | 8 | — |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SHAPES3D | 15917 | 1 | — |
| shapeTo3d | 15919 | 7 | — |
| buildVolume3d | 15926 | 141 | — |
| volumeAuto | 16069 | 10 | — |
| volumeAndSurface | 16081 | 5 | — |
| drawSphere | 16088 | 25 | — |
| clearVolume | 16114 | 8 | — |
| setVolumeShade | 16124 | 14 | — |
| solidNow | 16146 | 7 | — |
| showSolidValues | 16153 | 17 | — |
| solidRefresh | 16171 | 4 | — |
| closeVolumeBox | 16176 | 6 | — |
| volumeSurfacesChanged | 16183 | 30 | — |
| volumeSetup | 16214 | 10 | — |
| realRegion | 16234 | 9 | — |
| findRealRegion | 16243 | 58 | — |
| signChanges | 16302 | 9 | — |
| polar | 16311 | 1 | — |
| regionExpr | 16314 | 6 | — |
| regionNumeric | 16322 | 10 | — |
| regionDigits | 16333 | 1 | — |
| regionExact | 16339 | 1 | — |
| regionIntegral | 16342 | 9 | — |
| aboutValue | 16352 | 1 | — |
| computeVolume | 16355 | 32 | — |
| encOffer | 16390 | 9 | — |
| computeSurface | 16401 | 64 | — |
| encD | 16488 | 1 | — |
| encGrid | 16490 | 5 | — |
| encParts | 16496 | 22 | — |
| encEdge | 16520 | 14 | — |
| nearSimples | 16535 | 12 | — |
| nearSimple | 16547 | 1 | — |
| shiftSq | 16549 | 1 | — |
| encValues | 16551 | 1 | — |
| encRound | 16553 | 39 | — |
| encRect | 16594 | 33 | — |
| encSum | 16629 | 28 | — |
| encNumeric | 16659 | 6 | — |
| encText | 16666 | 12 | — |
| encExpr | 16680 | 13 | — |
| encIntegral | 16695 | 20 | — |
| encRegion | 16718 | 34 | — |
| computeEnclosed | 16753 | 72 | — |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| AND_WORD | 16842 | 1 | — |
| CUS_DEF | 16843 | 2 | — |
| parseIneqs | 16857 | 16 | — |
| cusP | 16874 | 1 | — |
| customRegion | 16876 | 97 | — |
| ineqPieces | 16975 | 69 | — |
| tsGrid | 17047 | 17 | — |
| TS_T | 17064 | 1 | — |
| TS_W | 17064 | 1 | — |
| pieceExpr | 17066 | 7 | — |
| pieceGrid | 17073 | 14 | — |
| pieceText | 17088 | 7 | — |
| cusBest | 17096 | 4 | — |
| cusIntegral | 17102 | 32 | — |
| cusGridIntegral | 17136 | 9 | — |
| cusShade | 17146 | 10 | — |
| computeCustom | 17157 | 80 | — |
| encFits | 17241 | 1 | — |
| plotExprs | 17247 | 17 | — |
| plotNote | 17265 | 12 | — |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| sampleExprs | 17338 | 1 | — |
| thumbContext | 17340 | 8 | — |
| thumbCurve | 17349 | 25 | — |
| thumb2d | 17374 | 29 | — |
| thumb3d | 17405 | 65 | — |
| buildSamples | 17471 | 17 | — |
| seeGraphFrom | 17491 | 13 | — |
| drawSample2d | 17504 | 4 | — |
| lnum | 17515 | 1 | — |
| lessonDot | 17516 | 6 | — |
| fact | 17522 | 1 | — |
| lessonKey | 17572 | 1 | — |
| drawLesson2d | 17573 | 5 | — |
| lessonUpdate | 17579 | 23 | — |
| lessonKeep | 17603 | 9 | — |
| drawSample3d | 17612 | 18 | — |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| VIEWS3D | 17643 | 6 | — |
| resetView3d | 17650 | 1 | — |
| endTurn3d | 17653 | 6 | — |
| setView3d | 17660 | 17 | — |
| closeViewMenu3d | 17678 | 4 | — |
| toggleViewMenu3d | 17682 | 13 | — |
| viridis | 17697 | 5 | — |
| hexRgb | 17702 | 1 | — |
| build3d | 17703 | 174 | — |
| zRange3d | 17878 | 11 | — |
| openPlot3dWith | 17891 | 49 | — |
| endRev3d | 17941 | 6 | — |
| showBack3d | 17949 | 9 | — |
| openSolid3d | 17965 | 32 | — |
| showModel3d | 17999 | 16 | — |
| realHost | 18017 | 1 | — |
| syncRealRow | 18018 | 5 | — |
| loadReal | 18024 | 5 | realLoading |
| realMesh | 18031 | 11 | — |
| realTexts | 18043 | 5 | — |
| openReal | 18048 | 11 | — |
| realArrived | 18063 | 18 | realLast |
| syncSecRow | 18082 | 16 | — |
| syncSeeRow | 18103 | 47 | — |
| seeSomething | 18153 | 10 | — |
| labText | 18164 | 1 | — |
| levelStep | 18167 | 1 | — |
| syncLevelRow | 18168 | 9 | — |
| setLevel3d | 18179 | 13 | — |
| modelValuesChanged | 18194 | 4 | — |
| startFill | 18199 | 17 | — |
| endModel3d | 18218 | 13 | — |
| nearLevel3d | 18233 | 16 | — |
| DIG_KINDS | 18262 | 1 | — |
| DIG_DEF | 18264 | 1 | — |
| digEngineMax | 18266 | 1 | — |
| digits | 18268 | 9 | — |
| digitsGroupChanged | 18278 | 1 | — |
| digSpecPic | 18282 | 5 | — |
| digRound | 18289 | 29 | — |
| digText | 18319 | 8 | — |
| digPic | 18328 | 1 | — |
| geoKind | 18330 | 1 | — |
| csvNum | 18332 | 1 | — |
| digitsChanged | 18336 | 8 | — |
| digitsGroupRows | 18348 | 79 | — |
| points3dData | 18428 | 7 | — |
| sliderRedraw3d | 18437 | 15 | — |
| frame3d | 18453 | 7 | — |
| compute3d | 18460 | 161 | — |
| legend3d | 18624 | 22 | — |
| joinedSolid | 18651 | 25 | — |
| mirroredPairs | 18680 | 18 | — |
| meetMirrored | 18701 | 11 | — |
| withPairs | 18713 | 10 | — |
| solidColors | 18726 | 5 | — |
| refineClips | 18739 | 56 | — |
| batchOf | 18799 | 1 | — |
| rimJobs | 18802 | 12 | — |
| specRims | 18831 | 73 | — |
| guessRims | 18909 | 25 | — |
| refineRims | 18940 | 35 | — |
| refineMirrored | 18982 | 38 | — |
| keepEqual3d | 19028 | 4 | — |
| keepRims3d | 19035 | 6 | — |
| rimsKept | 19041 | 9 | — |
| setEqual3d | 19050 | 5 | — |
| equal3dNow | 19055 | 6 | — |
| clearMark3d | 19061 | 1 | — |
| zoom3d | 19062 | 1 | — |
| requestDraw3d | 19063 | 1 | — |
| cssRgb | 19067 | 1 | — |
| mixRgb | 19068 | 1 | — |
| hslRgb | 19069 | 4 | — |
| volumeColor | 19077 | 31 | — |
| triBuf | 19129 | 12 | — |
| lampMap | 19153 | 50 | — |
| lampLit | 19210 | 28 | — |
| boxBlur | 19240 | 16 | — |
| floorShadow | 19271 | 23 | — |
| lampInBox | 19295 | 4 | — |
| floorLayer | 19302 | 54 | — |
| smoothStep | 19357 | 1 | — |
| surfacePaint | 19364 | 177 | — |
| matLook | 19575 | 9 | — |
| gl3dGroups | 19594 | 41 | — |
| gl3dWanted | 19637 | 1 | — |
| devFlag | 19640 | 1 | — |
| gl3dReady | 19641 | 1 | — |
| gl3dHide | 19643 | 1 | — |
| techBadgeText | 19647 | 6 | — |
| techBadge3d | 19653 | 14 | — |
| gl3dInit | 19768 | 47 | — |
| gl3dPeelTargets | 19816 | 11 | — |
| gl3dPaint | 19836 | 133 | — |
| parabolaSlope | 19971 | 9 | — |
| gridNormals | 19984 | 41 | — |
| rimModel | 20041 | 101 | — |
| liquidMesh | 20162 | 161 | — |
| rasterTri | 20327 | 34 | — |
| liquidPaint | 20370 | 195 | EXPT |
| startGrow | 20570 | 21 | — |
| showAngle3d | 20591 | 1 | — |
| setAngle3d | 20593 | 8 | — |
| shadowCrossFade | 20604 | 13 | — |
| turnShadow | 20623 | 16 | — |
| newMesh | 20654 | 1 | — |
| pp | 20656 | 1 | — |
| lineSeg | 20659 | 5 | — |
| curveSeg | 20666 | 8 | — |
| arcSeg | 20676 | 5 | — |
| earClip | 20683 | 32 | — |
| revolve | 20721 | 39 | — |
| profileOutline | 20761 | 7 | — |
| scaleMesh | 20769 | 5 | — |
| extrude | 20776 | 30 | — |
| rgbCss | 20806 | 1 | — |
| modelColors | 20808 | 5 | — |
| headPts | 20815 | 5 | — |
| pfSimplify | 20832 | 14 | — |
| profileModel | 20846 | 67 | — |
| shapeModel | 20921 | 110 | — |
| tankModel | 21036 | 69 | — |
| standingLiquid | 21106 | 26 | — |
| lyingLiquid | 21135 | 50 | — |
| meshToTris | 21188 | 20 | — |
| glassPaint | 21213 | 58 | — |
| seamPath | 21272 | 9 | — |
| modelOverlay | 21284 | 251 | — |
| modelData | 21536 | 4 | — |
| draw3d | 21540 | 782 | — |
| buildMeasure3d | 22323 | 13 | — |
| measTap3d | 22336 | 21 | — |
| pick3d | 22357 | 25 | — |
| setup3dGestures | 22388 | 102 | — |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| HEAD_TYPES | 22608 | 1 | — |
| HEAD_MORE | 22609 | 1 | — |
| headGeo | 22611 | 8 | — |
| glPiece | 22620 | 1 | — |
| glSum | 22621 | 1 | — |
| circleSeg | 22623 | 1 | — |
| headVolume | 22626 | 1 | — |
| headStanding | 22627 | 6 | — |
| headLying | 22633 | 10 | — |
| headTank | 22644 | 1 | — |
| headTankV | 22645 | 13 | — |
| headTankTop | 22658 | 1 | — |
| headSizes | 22691 | 12 | — |
| headRow | 22703 | 19 | — |
| tankHeadPic | 22723 | 19 | — |
| tankPic | 22746 | 22 | — |
| gaussLegendre | 22770 | 17 | — |
| ellipsoidAreaNum | 22791 | 13 | — |
| ellipsoidArea | 22806 | 13 | — |
| tankTop | 22826 | 1 | — |
| geoValue | 22851 | 7 | — |
| geoSizeProblem | 22861 | 22 | — |
| geoProblem | 22884 | 26 | — |
| openShapes | 22913 | 512 | — |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| PF_EX | 23434 | 5 | — |
| PF_ROWS200 | 23440 | 1 | — |
| pfPoints | 23442 | 16 | — |
| pfShape | 23459 | 57 | — |
| pfExact | 23517 | 2 | — |
| pfDensity | 23520 | 12 | — |
| openProfileTool | 23532 | 186 | — |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| shareApi | 23725 | 1 | — |
| legendWords | 23728 | 1 | — |
| shareMark | 23731 | 1 | — |
| shareFull | 23732 | 1 | — |
| graphPng | 23733 | 25 | — |
| drawMark | 23759 | 5 | — |
| wrapText | 23766 | 12 | — |
| cardCanvas | 23778 | 8 | — |
| answerPng | 23787 | 19 | — |
| tablePng | 23807 | 22 | — |
| shareData | 23830 | 6 | — |
| shareGraph2d | 23836 | 4 | — |
| shareGraph3d | 23840 | 16 | sheetResolve |
| gif3d | 23859 | 35 | — |
| gifEncode | 23897 | 43 | — |
| gifLzw | 23941 | 18 | — |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stlShow | 23975 | 1 | — |
| meshNew | 23977 | 1 | — |
| meshPt | 23978 | 6 | — |
| meshTri | 23984 | 1 | — |
| meshRevolve | 23986 | 10 | — |
| meshLoft | 23998 | 12 | — |
| meshDone | 24011 | 12 | — |
| meshVolume | 24023 | 9 | — |
| meshCheck | 24034 | 18 | — |
| stlText | 24053 | 12 | — |
| polySimplify | 24066 | 20 | — |
| stlSamples | 24088 | 5 | — |
| stlAt | 24095 | 11 | — |
| stlGrid | 24107 | 1 | — |
| stlMeridians | 24112 | 44 | — |
| stlSections | 24157 | 25 | — |
| stlProfilePoly | 24185 | 13 | — |
| stlBuild | 24200 | 35 | — |
| openStlSheet | 24237 | 55 | savingWhat, sheetResolve |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSections | 24305 | 208 | — |
| showSphere | 24514 | 8 | — |

### user definitions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| userDefs | 24535 | 14 | — |
| noteNames | 24550 | 10 | — |
| defineAgain | 24562 | 20 | — |
| openDefs | 24582 | 148 | — |
| updateVarsBtn | 24731 | 7 | — |
| invalidateCatalogs | 24739 | 15 | sugData, sugLoading |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtTime | 24757 | 9 | — |
| openRates | 24766 | 27 | ratesTime |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| histFiltered | 24800 | 1 | — |
| openHistSearch | 24807 | 11 | histQuery |
| closeHistSearch | 24818 | 10 | histQuery |
| filterHistory | 24828 | 16 | — |
| openHistSelect | 24863 | 15 | histSel, selLast |
| closeHistSelect | 24878 | 11 | histSel, selSeq |
| toggleSelected | 24889 | 10 | selLast |
| selectRange | 24900 | 10 | selLast |
| updateSelected | 24910 | 33 | selSeq |
| answerNumber | 24946 | 12 | — |
| valueNumber | 24959 | 5 | — |
| numbersOf | 24966 | 12 | — |
| selMore | 24978 | 29 | — |
| numbersTo | 25008 | 5 | — |
| copySelected | 25013 | 6 | — |
| sheetNumber | 25024 | 4 | — |
| tableAnswer | 25028 | 10 | — |
| tableExpr | 25041 | 5 | — |
| copySelectedTable | 25046 | 24 | — |
| promptSheet | 25071 | 19 | sheetResolve |

### memory keys

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildMemRow | 25096 | 12 | — |
| showMemory | 25108 | 4 | — |
| memOp | 25112 | 16 | memory |

### what is new

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statsWith | 25159 | 6 | — |
| NEWS | 25168 | 11 | — |
| tryTextbook | 25180 | 5 | — |
| closeNews | 25187 | 1 | newsCard |
| showNews | 25188 | 20 | newsCard, newsShown |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| DIGIT_SCREENS | 25223 | 19 | — |
| inGroup | 25246 | 1 | — |
| digitScreen | 25247 | 1 | — |
| digitsChosen | 25250 | 10 | — |
| digitsIsChanged | 25261 | 1 | — |
| digitsMax | 25263 | 4 | — |
| regionCurrency | 25292 | 9 | — |
| currencyDecimals | 25302 | 4 | — |
| MONEY | 25307 | 1 | moneyCur |
| roundDigits | 25316 | 48 | — |
| jsDigits | 25366 | 1 | — |
| groupedNum | 25368 | 12 | — |
| digitsRule | 25384 | 6 | — |
| digitsMark | 25393 | 1 | digitsSeen |
| fmtDigits | 25401 | 9 | — |
| fmtDigitsDec | 25413 | 9 | — |
| shownBefore | 25425 | 14 | — |
| seenExact | 25441 | 1 | — |
| rowDigits | 25444 | 1 | — |
| decimalsOf | 25450 | 5 | — |
| digitsPrecision | 25459 | 9 | — |
| shownRule | 25469 | 5 | — |
| digitsText | 25480 | 21 | — |
| digitsAuto | 25503 | 21 | — |
| digitsDesc | 25524 | 1 | — |
| digitsNow | 25525 | 13 | — |
| digitsClearAll | 25539 | 4 | — |
| screenDigitsChanged | 25545 | 5 | — |
| digitsButton | 25551 | 11 | — |
| digitsSheet | 25566 | 93 | sheetResolve |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtNum | 25666 | 8 | — |
| boxNum | 25686 | 3 | — |
| decOf | 25694 | 3 | — |
| decAlign | 25697 | 1 | — |
| decAdd | 25698 | 1 | — |
| decMul | 25699 | 1 | — |
| decNeg | 25700 | 1 | — |
| decCmp | 25701 | 1 | — |
| decDivText | 25704 | 7 | — |
| decText | 25713 | 6 | — |
| decShown | 25719 | 1 | — |
| nfKey | 25724 | 1 | — |
| nfOf | 25725 | 1 | — |
| swapNumFmt | 25726 | 7 | — |
| numBox | 25735 | 1 | — |
| boxReading | 25740 | 9 | — |
| plainNum | 25750 | 1 | — |
| convertBox | 25757 | 23 | — |
| boxLines | 25781 | 1 | — |
| heldBox | 25784 | 12 | — |
| toolSaved | 25801 | 18 | — |
| exprNum | 25824 | 1 | — |
| exprIn | 25825 | 1 | — |
| fmtMoney | 25830 | 1 | — |
| coreMoney | 25833 | 1 | — |
| settingsNow | 25836 | 1 | — |
| moneyStepText | 25838 | 1 | — |
| moneyScale | 25839 | 1 | — |
| numFmtTools | 25850 | 19 | — |
| simpleTool | 25869 | 209 | — |
| showTable | 26080 | 15 | — |
| saveTableCsv | 26096 | 17 | savingWhat |
| ROUNDING | 26122 | 1 | — |
| unitWord | 26123 | 1 | — |
| unitButtons | 26127 | 9 | — |
| addUnit | 26139 | 12 | — |
| openPriceTool | 26153 | 61 | — |
| openPercentTool | 26215 | 25 | — |
| openUnitPriceTool | 26244 | 66 | — |
| splitExact | 26318 | 13 | — |
| openSplitTool | 26331 | 32 | — |
| openLoanTool | 26364 | 60 | — |
| yearLabel | 26427 | 1 | — |
| openSavingsTool | 26429 | 30 | — |
| investLine | 26465 | 4 | — |
| priceAuto | 26472 | 1 | — |
| money | 26474 | 1 | — |
| signed | 26475 | 1 | — |
| shares | 26476 | 1 | — |
| floorMoneyE | 26478 | 1 | — |
| floorMoney | 26479 | 1 | — |
| feeOf | 26481 | 8 | — |
| countExact | 26493 | 6 | — |
| shareCount | 26499 | 1 | — |
| countRatio | 26502 | 1 | — |
| countMsg | 26503 | 1 | — |
| openPnlTool | 26507 | 52 | — |
| buyLine | 26561 | 9 | — |
| buyLines | 26570 | 9 | — |
| openAvgCostTool | 26580 | 84 | — |
| openMarginTool | 26670 | 66 | — |
| openPosSizeTool | 26738 | 41 | — |
| openYieldTool | 26781 | 68 | — |
| openCarryTool | 26850 | 33 | — |
| fxRate | 26887 | 6 | — |
| openFxStockTool | 26893 | 50 | — |
| eraOf | 26947 | 4 | — |
| isToday | 26954 | 1 | — |
| parseDate | 26956 | 20 | — |
| dayNum | 26976 | 1 | — |
| fromDay | 26977 | 1 | — |
| WEEK | 26978 | 1 | — |
| dateText | 26980 | 1 | — |
| dateIn | 26983 | 1 | — |
| openDateTool | 26984 | 45 | — |
| parseHM | 27030 | 15 | — |
| hmText | 27045 | 1 | — |
| ampm12 | 27049 | 5 | — |
| ampm12Ask | 27055 | 6 | — |
| openTimeTool | 27061 | 38 | — |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fuelTo | 27107 | 1 | — |
| fuelFrom | 27108 | 1 | — |
| CONV_KINDS | 27111 | 6 | — |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statTableOk | 27130 | 2 | — |
| STAT_EX | 27132 | 5 | — |
| statNum | 27138 | 12 | — |
| statNumAll | 27153 | 5 | — |
| statVal | 27160 | 9 | — |
| statPlain | 27174 | 14 | — |
| statTextTo | 27193 | 10 | — |
| statsTextsTo | 27205 | 10 | — |
| statsAmbiguous | 27216 | 10 | — |
| statCsvRows | 27230 | 14 | — |
| statMedian | 27244 | 1 | — |
| statSum | 27248 | 5 | — |
| statOne | 27254 | 17 | — |
| allSame | 27274 | 1 | — |
| statLine | 27277 | 17 | — |
| statR2 | 27296 | 10 | — |
| statModels | 27307 | 104 | — |
| NOTE_EX | 27426 | 5 | — |
| noteExpand | 27436 | 14 | — |
| slipKey | 27478 | 1 | — |
| notePasteRead | 27480 | 155 | — |
| importDecode | 27650 | 16 | — |
| importCsvRows | 27667 | 18 | — |
| noteOwnTable | 27688 | 7 | — |
| importParse | 27696 | 33 | — |
| importFailText | 27729 | 9 | — |
| messageSheet | 27740 | 12 | sheetResolve |
| importArrived | 27755 | 73 | statImport |
| openImportFile | 27830 | 17 | importPicker |
| noteRenumber | 27855 | 1 | — |
| NOTE_TABLE_EX | 27861 | 2 | — |
| noteWord | 27864 | 1 | — |
| noteUses | 27866 | 9 | — |
| openNotesTool | 27875 | 643 | savingWhat, statImport |
| statLgamma | 28523 | 9 | — |
| DISTS | 28533 | 7 | — |
| distCheck | 28542 | 7 | — |
| distPdf | 28550 | 14 | — |
| distMoments | 28565 | 7 | — |
| distRange | 28572 | 8 | — |
| distExpr | 28583 | 9 | — |
| distDiscreteQuantile | 28600 | 41 | — |
| binomExactAtLeast | 28643 | 27 | — |
| chartCanvas | 28671 | 15 | — |
| niceTicks | 28687 | 8 | — |
| tickNum | 28695 | 1 | — |
| binStep | 28699 | 10 | — |
| statPoly | 28710 | 20 | — |
| STAT_CURVE_SHORT | 28731 | 1 | — |
| fitLocked | 28733 | 1 | — |
| openStatsTool | 28734 | 681 | sheetResolve, statImport, statsFmtTo |
| openConverter | 29415 | 157 | — |

### tools

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| toolNorm | 29778 | 1 | — |
| toolMatches | 29779 | 6 | — |
| toolTexts | 29790 | 13 | toolTextsLoading |
| loadIT | 29804 | 1 | — |
| loadIT0 | 29805 | 11 | itLoading |
| toolMoment | 29821 | 1 | — |
| toolCopy | 29822 | 1 | — |
| toolKeep | 29823 | 1 | — |
| toolMemo | 29825 | 1 | — |
| toolMemoTable | 29826 | 1 | — |
| itApi | 29827 | 8 | — |
| loadCAD | 29837 | 1 | — |
| loadCAD0 | 29838 | 6 | cadLoading |
| cadApi | 29844 | 12 | — |
| openCAD | 29856 | 4 | — |
| pickCad | 29862 | 20 | cadPicker |
| cadTool | 29887 | 8 | — |
| cadArrived | 29895 | 26 | cadSeq |
| loadAR | 29923 | 1 | — |
| loadAR0 | 29924 | 5 | arLoading |
| arApi | 29931 | 7 | arDrawnLast |
| openAR | 29938 | 3 | — |
| loadTech | 29943 | 5 | techLoading |
| jsonOf | 29948 | 1 | — |
| techApi | 29949 | 23 | — |
| openTech | 29972 | 3 | — |
| addToolLine | 29977 | 11 | histPinned, history |
| openToolLine | 29988 | 1 | — |
| itKindOf | 29993 | 10 | — |
| itWork | 30003 | 4 | — |
| itPreview | 30008 | 8 | itSeq |
| itCommit | 30016 | 6 | — |
| updateItBand | 30025 | 16 | itBand, itBandKind |
| openIT | 30041 | 3 | — |
| useTool | 30044 | 11 | — |
| toolRow | 30055 | 5 | — |
| openTools | 30060 | 34 | — |
| PH_CATS | 30103 | 2 | — |
| PV | 30106 | 23 | — |
| PHYS | 30131 | 144 | — |
| sigDigits | 30276 | 8 | — |
| sigRound | 30286 | 13 | — |
| unitShow | 30300 | 1 | — |
| supNum | 30301 | 1 | — |
| unitDim | 30304 | 8 | — |
| physValue | 30314 | 11 | — |
| physParse | 30326 | 6 | — |
| physSolve | 30333 | 40 | — |
| openPhysicsTool | 30373 | 185 | — |
| PR_UNITS | 30566 | 1 | — |
| PR_LEVELS | 30567 | 1 | — |
| prRng | 30570 | 5 | — |
| prGcd | 30575 | 1 | — |
| prQ | 30576 | 1 | — |
| prQtext | 30577 | 1 | — |
| prPoly | 30580 | 9 | — |
| prMake | 30590 | 75 | — |
| prSteps | 30666 | 1 | — |
| prAsk | 30667 | 6 | — |
| prAnswer | 30674 | 8 | — |
| prParts | 30683 | 7 | — |
| prJudge | 30691 | 23 | — |
| prHint | 30715 | 11 | — |
| prRedo | 30726 | 1 | — |
| prRedoAdd | 30727 | 1 | — |
| prRedoDel | 30728 | 1 | — |
| PR_IT_UNITS | 30732 | 2 | — |
| prIsIT | 30734 | 1 | — |
| prSub | 30735 | 1 | — |
| prGroup4 | 30736 | 1 | — |
| prMakeIT | 30737 | 76 | — |
| prAskIT | 30813 | 26 | — |
| prAnswerIT | 30839 | 12 | — |
| prJudgeIT | 30851 | 18 | — |
| prHintIT | 30870 | 25 | — |
| IT_FIELDS | 30898 | 32 | — |
| itGoName | 31046 | 6 | — |
| itGo | 31052 | 4 | — |
| itIndexInto | 31057 | 23 | — |
| openITIndex | 31080 | 12 | — |
| prPrintPage | 31094 | 13 | — |
| prPrint | 31107 | 10 | prLastPrint |
| openPracticeTool | 31117 | 107 | — |
| LEARN_CARDS | 31227 | 74 | — |
| LEARN_LEVELS | 31311 | 1 | — |
| cardOf | 31320 | 1 | — |
| levelName | 31321 | 1 | — |
| openLearn | 31322 | 29 | — |
| cardGraph | 31352 | 34 | — |
| cardExample | 31387 | 18 | — |
| cardSection | 31405 | 1 | — |
| openCard | 31407 | 34 | — |
| autoArgs | 31442 | 10 | — |
| openAutoCard | 31452 | 27 | — |
| keyWhere | 31483 | 8 | — |
| howShown | 31491 | 1 | — |
| howGo | 31492 | 1 | — |
| howRow | 31493 | 9 | — |
| cardForLine | 31503 | 24 | — |
| cardKeys | 31528 | 1 | — |
| cardHow | 31533 | 7 | — |
| lsE | 31541 | 1 | — |
| lsS | 31542 | 1 | — |
| lessonFill | 31553 | 10 | — |
| prHow | 31564 | 1 | — |
| unitSheet | 31567 | 10 | — |
| newestLine | 31580 | 1 | — |
| openToolId | 31581 | 1 | — |
| open3dTry | 31582 | 7 | — |
| needLine | 31589 | 1 | — |
| APP_CARDS | 31590 | 36 | — |
| openAppCard | 31626 | 9 | — |
| ownFormulas | 31645 | 4 | — |
| openAreaTool | 31650 | 7 | — |
| openRevolutionTool | 31658 | 7 | — |

### lists

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| listTabs | 31670 | 8 | — |
| openLists | 31678 | 6 | — |
| recalcWithDigits | 31688 | 38 | — |

### result actions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| beforeNote | 31741 | 2 | — |
| copyActs | 31743 | 1 | — |
| valueSheet | 31744 | 6 | — |
| resultSheet | 31752 | 12 | — |
| shownToEngine | 31766 | 7 | — |
| keepResult | 31778 | 36 | histPinned, history |

### settings

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSettings | 31928 | 198 | S, lastSaved |
| settingsChanged | 32126 | 31 | groupShown, mathShown, page, page2, wrapShown |
| updateChips | 32159 | 10 | — |
| fitBar | 32173 | 8 | — |
| setPrecisionNow | 32184 | 10 | — |
| precisionSheet | 32195 | 14 | — |
| cycle | 32209 | 7 | — |

### about

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| rateApp | 32235 | 5 | — |
| shareApp | 32241 | 6 | — |
| sendFeedback | 32249 | 9 | — |
| openAbout | 32258 | 51 | — |
| loadLicenses | 32310 | 10 | — |
| openLicenses | 32320 | 26 | — |

### Pro

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| proPrompt | 32353 | 36 | sheetResolve |
| termsNotice | 32390 | 5 | — |
| openTerms | 32398 | 1 | — |
| cautionLine | 32404 | 4 | — |
| joinSentences | 32409 | 4 | — |
| PRO_FIXED | 32414 | 7 | — |
| PRO_PHOTO_LANG | 32426 | 1 | — |
| PRO_LINE | 32428 | 24 | — |
| PRO_INFO | 32453 | 32 | — |
| proFeatures | 32489 | 7 | — |
| proIco | 32519 | 6 | — |
| freeFeatures | 32526 | 6 | — |
| openPro | 32532 | 7 | — |
| proStrip | 32543 | 18 | — |
| fillPro | 32561 | 78 | — |
| buyPro | 32639 | 4 | — |
| restorePro | 32643 | 5 | — |
| proChanged | 32649 | 11 | PRO |

### export

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| historyCsv | 32664 | 30 | — |
| plainNumber | 32695 | 5 | — |
| clearHistImport | 32708 | 4 | histImport |
| importHistory | 32712 | 6 | histImport |
| fitFormOk | 32732 | 1 | — |
| histArith | 32733 | 15 | — |
| histValueOk | 32748 | 1 | — |
| histDec | 32756 | 1 | — |
| histKindCell | 32760 | 1 | — |
| histSolFits | 32766 | 7 | — |
| histValueFits | 32775 | 13 | — |
| histToolFromFile | 32792 | 15 | — |
| histKeyExpr | 32808 | 1 | — |
| histFromComma | 32810 | 7 | — |
| histFromFile | 32821 | 6 | — |
| histExprFromFile | 32830 | 4 | — |
| histMinute | 32836 | 1 | — |
| histFileSame | 32849 | 21 | — |
| histAnswerKey | 32873 | 6 | — |
| histSameLine | 32879 | 7 | — |
| renumberRead | 32890 | 12 | histNo |
| histTimeFromFile | 32903 | 6 | — |
| parseHistoryFile | 32910 | 65 | — |
| readHistoryFile | 32975 | 64 | histPinned, history |
| exportHistory | 33039 | 15 | — |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| quickApi | 33060 | 5 | — |
| quickLabels | 33065 | 7 | — |
| syncWidget | 33073 | 9 | widgetSent |
| syncQuick | 33083 | 5 | — |
| quickRow | 33089 | 6 | — |
| quickMatches | 33098 | 5 | — |
| openQuickSheet | 33116 | 29 | sheetResolve |
| quickSteps | 33146 | 22 | sheetResolve |
| quickAnswer | 33169 | 7 | — |
| fileSaved | 33176 | 14 | savingWhat |

### back/pause

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| RESET_PARTS | 33211 | 7 | — |
| resetKeys | 33222 | 14 | — |
| resetSheet | 33236 | 23 | sheetResolve |
| undoKept | 33261 | 12 | — |
| undoReady | 33275 | 4 | — |
| UNDO_FULL | 33279 | 2 | — |
| ENGINE_WAIT | 33281 | 1 | — |
| undoAfterFailure | 33284 | 7 | — |
| resetAll | 33291 | 29 | histNo, history |
| deleteUserDefs | 33321 | 5 | — |
| putBackDefs | 33327 | 10 | — |
| resetUndo | 33337 | 20 | — |
| BACKUP_PARTS | 33397 | 7 | — |
| backupPartOf | 33406 | 9 | — |
| plainObj | 33415 | 1 | — |
| nameOk | 33417 | 1 | — |
| textOk | 33418 | 1 | — |
| defVarOk | 33419 | 1 | — |
| defFuncOk | 33420 | 1 | — |
| backupValue | 33422 | 38 | — |
| backupCheck | 33463 | 45 | — |
| utf8Size | 33510 | 10 | — |
| megabytes | 33520 | 1 | — |
| groupedInt | 33521 | 1 | — |
| backupOver | 33523 | 35 | — |
| backupData | 33559 | 23 | — |
| backupExport | 33582 | 35 | savingWhat |
| backupSaved | 33618 | 12 | — |
| backupImportPick | 33632 | 18 | backupPicker |
| backupFailText | 33650 | 13 | — |
| backupArrived | 33664 | 7 | — |
| backupSheet | 33672 | 25 | sheetResolve |
| backupApply | 33698 | 45 | — |
| closeBackupTip | 33747 | 1 | backupTip |
| maybeBackupTip | 33748 | 21 | backupTip |

### boot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SKINS | 33781 | 3 | — |
| activeSkin | 33784 | 1 | — |
| skinFace | 33786 | 6 | — |
| openSettingAt | 33793 | 8 | — |
| openThemes | 33802 | 5 | — |
| closeSkinTip | 33812 | 1 | skinTip |
| maybeSkinTip | 33813 | 21 | skinTip |
| tellBars | 33837 | 8 | barsTold |
| applyKeyHints | 33847 | 7 | — |
| addKeyHint | 33855 | 4 | — |
| syncKeyHints | 33859 | 6 | — |
| fitKeyHints | 33867 | 13 | — |
| applyTheme | 33881 | 23 | appearanceTold, skinShown |
| autoUpdateRates | 33912 | 17 | ratesTime |
| localizeStatic | 33936 | 20 | — |
| chooseLanguage | 33959 | 5 | — |
| langAutoLabel | 33965 | 5 | — |
| langAutoNote | 33970 | 1 | — |
| setLanguage | 33971 | 25 | — |
| boot | 34020 | 28 | — |
| startupMark | 34053 | 8 | — |
| startEngine | 34061 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime |
