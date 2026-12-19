# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,147、ページの関数の一番上の関数 1,489、共有の変数（let）140。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 |
|---|---|---|---|
| draw3d | 21555 | 782 | 3D plot |
| openStatsTool | 28751 | 681 | statistics (1.12.0, C4) |
| openNotesTool | 27892 | 643 | statistics (1.12.0, C4) |
| openShapes | 22928 | 512 | shapes: area, length, volume |
| modelOverlay | 21299 | 251 | 3D plot |
| commitWork | 4683 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |
| simpleTool | 25886 | 209 | everyday calculations (1.12.0, C1) |
| openSections | 24320 | 208 | volume from measured values (1.11.0) |
| curveSolidShape | 15155 | 204 | solids of revolution (2D graph, 1.11.0) |
| openSettings | 31945 | 198 | settings |
| liquidPaint | 20385 | 195 | 3D plot |
| openWhole | 8155 | 189 | next steps and details (1.15.0) |
| openProfileTool | 23547 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) |
| openPhysicsTool | 30390 | 185 | tools |
| surfacePaint | 19379 | 177 | 3D plot |
| openPlot | 12406 | 174 | sliders (1.15.0) |
| build3d | 17718 | 174 | 3D plot |
| computeCurveSolid | 15378 | 163 | solids of revolution (2D graph, 1.11.0) |
| compute3d | 18475 | 161 | 3D plot |
| liquidMesh | 20177 | 161 | 3D plot |
| openConverter | 29432 | 157 | statistics (1.12.0, C4) |
| notePasteRead | 27497 | 155 | statistics (1.12.0, C4) |
| openDefs | 24597 | 148 | user definitions |
| PHYS | 30148 | 144 | tools |
| buildVolume3d | 15941 | 141 | volume (3D graph) |
| buildRevolution | 14902 | 139 | solids of revolution (2D graph, 1.11.0) |
| revShells | 14658 | 137 | solids of revolution (2D graph, 1.11.0) |
| setupPlotGestures | 13033 | 134 | sliders (1.15.0) |
| gl3dPaint | 19851 | 133 | 3D plot |
| casTry | 4151 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10414 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1294 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2242 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26112 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1193 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9886 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1301 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1748 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1983 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24771 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7324 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2207 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24877 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27770 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1298 | 43 | 2 | keepLine, releaseKept |
| histSel | 1274 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1303 | 7 | 2 | liveCell, liveCellOff |
| page | 1583 | 7 | 2 | setPage, settingsChanged |
| sugData | 11299 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33775 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1274 | 4 | 2 | closeNews, showNews |
| fromBand | 1304 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 441 | 3 | 2 | ansAgain, ansBack |
| committing | 4660 | 3 | 2 | commit, commitWork |
| skinTip | 33840 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1274 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1303 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1374 | 2 | 2 | autoFold, foldKeys |
| stopping | 4660 | 2 | 2 | commit, commitWork |
| refitT | 562 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 624 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1274 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1302 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4660 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10745 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11299 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11299 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32723 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25407 | 4 | 1 | digitsMark |
| histReveal | 1307 | 3 | 1 | revealHistLine |
| pinch | 1434 | 3 | 1 | bindPinch |
| olderJob | 7324 | 3 | 1 | renderHistory |
| engineName | 32242 | 3 | 1 | startEngine |
| toastTimer | 282 | 2 | 1 | toast |
| ansFromPage | 451 | 2 | 1 | setAnsFromPage |
| memory | 1276 | 2 | 1 | memOp |
| liveRes | 1302 | 2 | 1 | showPreview |
| progEl | 1920 | 2 | 1 | progBand |
| previewTimer | 2755 | 2 | 1 | exprChanged |
| busyTimer | 4660 | 2 | 1 | commitWork |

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
| casLoad | 3820 | 5 | casLoading |
| CAS_FAIL | 3825 | 9 | — |
| casFailText | 3836 | 1 | — |
| casPlain | 3843 | 1 | — |
| casShownPlain | 3844 | 1 | — |
| casPlainReply | 3849 | 6 | — |
| casSame | 3856 | 5 | — |
| casNum | 3877 | 6 | — |
| casClose | 3885 | 5 | — |
| ckVerdict | 3890 | 1 | — |
| listOf | 3891 | 1 | — |
| casCheck | 3892 | 107 | — |
| casBoolNum | 4000 | 5 | — |
| casDefinite | 4010 | 46 | — |
| casPoleFail | 4062 | 28 | — |
| casSidesFail | 4094 | 23 | — |
| topSplit | 4118 | 9 | — |
| casAngled | 4133 | 1 | — |
| giacPairExact | 4139 | 12 | — |
| casTry | 4151 | 130 | casUsed |
| withGiac | 4286 | 19 | — |
| undoneMessage | 4305 | 63 | — |
| topArgs | 4369 | 10 | — |
| engineForm | 4383 | 75 | — |
| exactAgain | 4469 | 11 | — |
| fixIntegral | 4480 | 31 | — |
| QUANTITY | 4517 | 15 | — |
| quantityName | 4532 | 1 | — |
| dimText | 4534 | 12 | — |
| mismatchNote | 4546 | 4 | — |
| showUnitLine | 4551 | 25 | — |
| showPreview | 4584 | 8 | livePending, liveRes |
| squashExpr | 4596 | 1 | — |
| sameAsTyped | 4597 | 1 | — |
| showPreviewIn | 4598 | 32 | — |
| inchHint | 4633 | 7 | — |
| inchNote | 4640 | 11 | — |
| cutMessage | 4652 | 6 | — |
| commit | 4671 | 12 | committing, stopping |
| commitWork | 4683 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping |
| keptOpts | 4931 | 1 | — |
| keptStale | 4932 | 1 | — |
| keptGoesOn | 4934 | 1 | — |
| flashRecorded | 4938 | 7 | flashTimer |
| keepLine | 4945 | 40 | kept, sugSeq, tapMarks |
| keptFit | 4989 | 19 | — |
| releaseKept | 5010 | 31 | kept |
| keptCut | 5046 | 47 | — |
| keptStillNewest | 5094 | 5 | — |
| refreshDefined | 5115 | 8 | defCount |
| saveArgs | 5125 | 16 | — |
| definitionMade | 5141 | 27 | — |
| setInput | 5169 | 8 | — |
| ansResolved | 5183 | 13 | — |
| ansAgain | 5201 | 22 | ansLater |
| announce | 5246 | 7 | — |
| formBoxes | 5279 | 1 | — |
| cfRow | 5281 | 1 | — |
| cfCol | 5282 | 1 | — |
| cfOp | 5283 | 1 | — |
| cfBig | 5284 | 1 | — |
| cfT | 5285 | 1 | — |
| cfLbl | 5286 | 1 | — |
| textWidth | 5386 | 1 | — |
| cfTeX | 5388 | 1 | — |
| renderTeX | 5389 | 4 | — |
| scanBox | 5397 | 11 | — |
| boxText | 5409 | 5 | — |
| isName | 5414 | 1 | — |
| asUnknown | 5417 | 5 | — |
| formUnknown | 5425 | 1 | — |
| formDefinedVar | 5427 | 9 | — |
| formVar | 5437 | 5 | — |
| formValue | 5442 | 10 | — |
| eqNames | 5453 | 4 | — |
| countEq | 5457 | 1 | — |
| formProblems | 5459 | 36 | — |
| formMissing | 5496 | 9 | — |
| openForm | 5506 | 121 | editTarget |
| makeFormBox | 5627 | 47 | editTarget |
| parseMatrix | 5689 | 24 | — |
| matrixLayout | 5713 | 50 | — |
| saveMatrixCells | 5763 | 3 | — |
| buildMatrixGrid | 5767 | 34 | editTarget |
| cellPos | 5802 | 7 | — |
| showCellPos | 5809 | 5 | — |
| matrixExpr | 5814 | 26 | — |
| equationsLayout | 5842 | 10 | — |
| saveEqCells | 5852 | 1 | — |
| buildEquations | 5853 | 34 | editTarget |
| eqHint | 5887 | 2 | — |
| removeEquation | 5889 | 10 | — |
| eqVarNames | 5900 | 6 | — |
| eqSide | 5907 | 5 | — |
| solveExpr | 5912 | 13 | — |
| matrixProblem | 5926 | 4 | — |
| closeForm | 5930 | 11 | editTarget |
| formNext | 5942 | 4 | — |
| focusBox | 5949 | 8 | editTarget |
| formMove | 5958 | 11 | — |
| formEnter | 5972 | 17 | — |
| formChanged | 5989 | 63 | — |
| revealResult | 6056 | 14 | — |
| formInsert | 6071 | 17 | — |
| formCalculate | 6088 | 16 | editTarget |
| formSnapshot | 6113 | 8 | — |
| formRestore | 6121 | 8 | — |
| formRemember | 6130 | 19 | — |
| keepDraft | 6152 | 5 | — |
| updateFormBar | 6157 | 5 | — |
| formStep | 6163 | 14 | — |
| formClear | 6177 | 10 | editTarget |
| formMenu | 6188 | 23 | — |
| matrixCells | 6212 | 10 | — |
| setMatrixCells | 6222 | 12 | editTarget |
| matrixEdit | 6235 | 8 | — |
| pastedDecimals | 6252 | 6 | — |
| pasteValue | 6260 | 6 | — |
| ungroupPasted | 6268 | 10 | — |
| pastedValues | 6279 | 11 | — |
| pasteChoice | 6290 | 48 | — |
| pastedExpr | 6345 | 8 | — |
| pasteToHistory | 6353 | 26 | — |
| undoPasteToHistory | 6379 | 27 | — |
| parseBlock | 6406 | 17 | — |
| formPaste | 6423 | 42 | — |
| splitTop | 6467 | 11 | — |
| formFromExpr | 6478 | 41 | — |
| markFaultyBox | 6521 | 8 | — |
| hasX | 6535 | 1 | — |
| hasVar | 6536 | 1 | — |
| r6 | 6537 | 1 | — |
| eqVars | 6538 | 4 | — |
| formGraphable | 6542 | 19 | — |
| resultNumbers | 6562 | 9 | — |
| around | 6571 | 1 | — |
| pairText | 6572 | 1 | — |
| formGraph | 6573 | 83 | — |
| plotMatrixRows | 6657 | 11 | — |
| plotSystem | 6669 | 15 | — |
| matrixRows | 6695 | 15 | — |
| graphRoute | 6710 | 32 | — |
| graphOf | 6742 | 23 | — |
| graphLabel | 6766 | 2 | — |
| plottable | 6773 | 3 | — |
| updateNextBox | 6782 | 1 | — |
| beforeClose | 6784 | 4 | — |
| selectBox | 6790 | 17 | — |
| firstPart | 6809 | 5 | — |
| lineRefs | 6821 | 1 | — |
| expandLineRefs | 6822 | 20 | — |
| expandHistRefs | 6844 | 16 | — |
| insertText | 6863 | 7 | — |
| wrapValue | 6870 | 12 | — |
| shownRoundNote | 6884 | 7 | — |
| roundHowText | 6892 | 5 | — |
| legacyInsertText | 6898 | 20 | — |
| approxDecimal | 6923 | 4 | — |
| halfUlp | 6928 | 5 | — |
| applyUnc | 6935 | 9 | — |
| settlePM | 6947 | 24 | — |
| settleUnc | 6975 | 14 | — |
| pmRight | 7006 | 21 | — |
| NUM_APPROXED | 7027 | 1 | — |
| lossKind | 7028 | 14 | — |
| decNoEndZeros | 7043 | 1 | — |
| lossFound | 7046 | 17 | — |
| settleLoss | 7065 | 39 | — |
| lossPreview | 7106 | 6 | — |
| decParts | 7113 | 6 | — |
| sigDigits | 7120 | 1 | — |
| roundSig | 7122 | 12 | — |
| decAgree | 7135 | 7 | — |
| curPrecision | 7143 | 1 | — |
| ansPrecision | 7147 | 1 | — |
| ansBack | 7163 | 10 | ansLater |
| hpGet | 7177 | 1 | — |
| bigDecimal | 7179 | 3 | — |
| shownDecimal | 7183 | 5 | — |
| refApprox | 7189 | 10 | — |
| refineRefs | 7203 | 19 | — |
| endsWithValue | 7234 | 11 | — |
| startsWithValue | 7246 | 6 | — |
| isFunctionName | 7252 | 4 | — |
| insertResult | 7257 | 32 | tapRef |
| addTapMark | 7291 | 9 | — |
| dropTapMark | 7300 | 1 | tapMarks |
| pruneTapMarks | 7302 | 6 | tapMarks |
| tapMarkOf | 7308 | 1 | — |
| paintTapMark | 7309 | 8 | — |
| paintTapMarks | 7317 | 1 | — |
| renderHistory | 7325 | 39 | histPinned, olderJob, olderLeft |
| drawOlderLater | 7364 | 4 | — |
| drawOlder | 7368 | 14 | olderLeft |
| drawAllOlder | 7383 | 1 | — |
| prettyExpr | 7387 | 12 | — |
| historyItem | 7400 | 52 | — |
| fitResultBox | 7454 | 21 | — |
| fitMatrices | 7480 | 16 | — |
| oneItems | 7501 | 1 | — |
| oneLinesOff | 7502 | 1 | — |
| oneLineMay | 7503 | 11 | — |
| oneLines | 7514 | 14 | — |
| edgeFade | 7530 | 6 | — |
| fadeSel | 7540 | 1 | — |
| fadesIn | 7541 | 6 | — |
| dropStrayClick | 7554 | 9 | — |
| bindLongPress | 7563 | 22 | — |
| placeNumbers | 7589 | 45 | numQ |
| lineFsMax | 7640 | 1 | — |
| lineFsApply | 7641 | 8 | — |
| lineSizeSheet | 7649 | 32 | sheetResolve |
| historyMenu | 7681 | 89 | — |
| functionOfX | 7773 | 8 | — |
| outerParens | 7782 | 9 | — |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| nextSteps | 7801 | 57 | — |
| moneyOf | 7860 | 7 | — |
| toolWith | 7870 | 9 | — |
| convertWith | 7880 | 13 | — |
| runStep | 7893 | 4 | — |
| runStepOnly | 7897 | 11 | — |
| keepWithOpts | 7909 | 8 | — |
| refreshSteps | 7920 | 3 | — |
| refreshStepsNow | 7923 | 13 | — |
| vtDec | 7943 | 6 | — |
| vtScale | 7949 | 1 | — |
| vtText | 7950 | 6 | — |
| vtXs | 7957 | 25 | — |
| vtValue | 7984 | 20 | — |
| openValueTable | 8004 | 101 | — |
| detailRows | 8113 | 35 | — |
| openWhole | 8155 | 189 | wholeSeq, wvCancel |
| openDetails | 8344 | 64 | detailSeq, sheetResolve |
| detailGraph | 8409 | 31 | — |
| unitRows | 8441 | 20 | — |
| rowActions | 8461 | 7 | — |
| stepSplit | 9573 | 12 | — |
| stepRaw | 9585 | 22 | — |
| stepFits | 9608 | 2 | — |
| factoredAnswer | 9611 | 1 | — |
| stepJob | 9615 | 16 | — |
| STEP_OPTS | 9632 | 1 | — |
| stepNum | 9633 | 12 | — |
| stepValues | 9645 | 9 | — |
| stepCheck | 9656 | 60 | — |
| stepCheck2 | 9718 | 37 | — |
| openSteps | 9757 | 112 | histPinned, sheetResolve, stepSeq |
| historyChanged | 9870 | 7 | — |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| showFromBand | 9912 | 7 | fromBand |
| hideFromBand | 9919 | 1 | fromBand |
| editFromBand | 9920 | 8 | — |
| ANGLE_NAME | 9933 | 1 | — |
| lineOpts | 9934 | 1 | — |
| angleNote | 9935 | 6 | — |
| startHistEdit | 9941 | 26 | histEdit |
| markEditing | 9967 | 1 | — |
| syncLiveRow | 9975 | 59 | — |
| liveCell | 10041 | 41 | liveCellOn, liveComposing |
| fromCell | 10083 | 7 | — |
| caretX | 10092 | 1 | — |
| liveCaret | 10101 | 9 | — |
| liveCellOff | 10110 | 7 | liveCellOn, liveComposing |
| cellSpot | 10120 | 14 | — |
| revealCaret | 10134 | 16 | histPinned |
| queueLive | 10150 | 1 | liveQ |
| endHistEdit | 10155 | 11 | histEdit |
| defName | 10167 | 1 | — |
| escRe | 10168 | 1 | — |
| usesName | 10169 | 1 | — |
| ansUses | 10170 | 1 | — |
| refsAt | 10174 | 1 | — |
| ansGone | 10177 | 7 | — |
| ansIdx | 10185 | 1 | — |
| withAns | 10186 | 9 | — |
| snapEntry | 10198 | 1 | — |
| putEntry | 10199 | 1 | — |
| recalcLine | 10201 | 26 | — |
| editDependents | 10229 | 12 | — |
| isAnsNow | 10244 | 1 | — |
| engineAsHistory | 10245 | 10 | — |
| redrawEntries | 10255 | 9 | — |
| revealHistLine | 10268 | 33 | histPinned, histReveal |
| flashLines | 10302 | 11 | — |
| applyHistEdit | 10314 | 91 | histEdit |
| tapButton | 10406 | 6 | — |
| sheet | 10415 | 17 | sheetResolve |
| closeSheet | 10432 | 9 | sheetResolve |
| confirmSheet | 10441 | 3 | — |
| MOVED | 10462 | 6 | — |
| buildDrawer | 10468 | 21 | — |
| openDrawer | 10489 | 6 | — |
| closeDrawer | 10495 | 8 | — |
| historyActions | 10505 | 12 | — |
| menuAction | 10520 | 24 | — |
| emptyHistoryToast | 10552 | 5 | — |
| clearAllHistory | 10557 | 36 | clearUndo, histNo |
| remapRefsOutside | 10594 | 9 | undoText |
| panel | 10607 | 38 | — |
| pinAnswer | 10651 | 64 | — |
| fitTitle | 10718 | 7 | — |
| closePanel | 10726 | 12 | — |

### examples

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| takeNextOpts | 10746 | 1 | nextOpts |
| STARTERS | 10751 | 14 | — |
| runStarter | 10765 | 6 | nextOpts |
| useExample | 10913 | 5 | — |
| openExamples | 10918 | 31 | — |

### catalogs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| loadCatalog | 10952 | 29 | — |
| addRegionCurrency | 10987 | 7 | — |
| catName | 11031 | 1 | — |
| openCatalog | 11166 | 73 | — |
| catalogRow | 11239 | 31 | — |
| functionTemplate | 11272 | 11 | — |
| useItem | 11283 | 5 | — |
| unitText | 11325 | 5 | — |
| loadSugData | 11330 | 7 | sugLoading |
| buildSugData | 11337 | 26 | sugData |
| sugContext | 11365 | 11 | — |
| lookupUnit | 11376 | 15 | — |
| unitsIn | 11393 | 14 | — |
| unitNote | 11407 | 1 | — |
| conversionChips | 11409 | 13 | — |
| nameChips | 11424 | 38 | — |
| unitCategory | 11463 | 4 | — |
| showSuggest | 11467 | 11 | — |
| applySuggest | 11479 | 15 | — |
| ARG_WORDS | 11499 | 40 | — |
| ARG_FUNCS | 11539 | 62 | — |
| argContext | 11606 | 18 | — |
| updateArgHint | 11624 | 31 | ahHidden, ahOpen |
| updateSuggest | 11659 | 12 | sugSeq |

### plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| kindName | 11687 | 1 | — |
| topParts | 11689 | 12 | — |
| topEquals | 11702 | 9 | — |
| lineItems | 11713 | 28 | — |
| equal2dKey | 11745 | 1 | — |
| equal2dFor | 11746 | 9 | — |
| plotItems | 11755 | 7 | — |
| boxKind | 11763 | 1 | — |
| tRange | 11765 | 1 | — |
| sampleCurve | 11767 | 27 | — |
| marchCells | 11796 | 48 | — |
| gridAxis | 11844 | 1 | — |
| computeImplicit | 11846 | 45 | — |
| implicitWindow | 11892 | 8 | — |
| shownExpr | 11903 | 1 | — |
| setItems | 11904 | 25 | — |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| slIsLetter | 11941 | 1 | — |
| sliderLetters | 11943 | 13 | — |
| withSliders | 11957 | 4 | — |
| sliderOf | 11964 | 9 | — |
| sliderSet | 11973 | 5 | — |
| sliderNum | 11979 | 5 | — |
| sliderValues | 11984 | 5 | — |
| sliderShown | 11989 | 1 | — |
| sliderBox | 11992 | 125 | sheetResolve |
| sliderRedraw2d | 12118 | 22 | — |
| sliderGif | 12142 | 39 | — |
| frameWithBand | 12182 | 12 | — |
| closedCurve | 12196 | 6 | — |
| selfCrossings | 12208 | 35 | — |
| crossesItself | 12243 | 38 | — |
| overlapShare | 12284 | 36 | — |
| curvesBoxOf | 12320 | 1 | — |
| curveValue | 12321 | 14 | — |
| curveToolsChanged | 12335 | 23 | — |
| computeCurves | 12358 | 9 | — |
| curvesBox | 12368 | 8 | — |
| drawCurves | 12376 | 19 | — |
| nearestCurvePoint | 12396 | 10 | — |
| openPlot | 12406 | 174 | — |
| openPlotWith | 12588 | 30 | — |
| numValue | 12622 | 4 | — |
| exactText | 12627 | 5 | — |
| applyPending | 12633 | 35 | — |
| compute | 12668 | 84 | — |
| autoView | 12752 | 50 | — |
| ctlRoom | 12803 | 4 | — |
| withoutRoom | 12808 | 5 | — |
| gifRoom | 12814 | 5 | — |
| niceStep | 12819 | 6 | — |
| engineNum | 12826 | 3 | — |
| fmt | 12830 | 7 | — |
| gridValues | 12839 | 8 | — |
| viewOk | 12848 | 4 | — |
| draw | 12852 | 108 | — |
| drawAreaEdges | 12963 | 27 | — |
| shortValue | 12992 | 10 | — |
| zoom | 13002 | 11 | — |
| setupPlotGestures | 13033 | 134 | — |
| showPoint | 13167 | 22 | — |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildCalc2d | 13193 | 42 | — |
| measRound | 13239 | 1 | — |
| measShow | 13240 | 4 | — |
| measAnswer | 13245 | 13 | — |
| measBegin | 13261 | 4 | — |
| measSeen | 13265 | 1 | — |
| buildMeasure2d | 13266 | 14 | — |
| measTap | 13281 | 26 | — |
| calcFunctionsChanged | 13307 | 6 | — |
| drawTangent | 13314 | 14 | — |
| markFeatures | 13329 | 31 | — |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| iOpts | 13370 | 1 | — |
| sampleOpts | 13374 | 1 | — |
| fullTurn | 13375 | 1 | — |
| subXY | 13377 | 6 | — |
| absBars | 13386 | 10 | — |
| recipSqrt | 13397 | 10 | — |
| symText | 13408 | 6 | — |
| exactIntegral | 13419 | 22 | — |
| sumVector | 13443 | 8 | — |
| tsIntegral | 13456 | 19 | — |
| tsResult | 13477 | 7 | — |
| trustedDigits | 13484 | 1 | — |
| gkParts | 13491 | 13 | — |
| tsAnnulus | 13510 | 18 | — |
| tsDisk | 13528 | 1 | — |
| roundIntegrand | 13530 | 11 | — |
| simpsonRect | 13543 | 27 | — |
| fmtV | 13570 | 1 | — |
| bestValue | 13572 | 4 | — |
| sumValues | 13577 | 13 | — |
| shownValue | 13590 | 1 | — |
| valueShown | 13598 | 1 | — |
| exactForm | 13600 | 6 | — |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| simpleIn | 13619 | 22 | — |
| realSamples | 13642 | 5 | — |
| nonRealAt | 13648 | 5 | — |
| realEdge | 13655 | 16 | — |
| realIntervals | 13674 | 25 | — |
| intersectParts | 13700 | 8 | — |
| realParts | 13712 | 12 | — |
| rangeNums | 13725 | 6 | — |
| partsText | 13732 | 1 | — |
| realNote | 13733 | 2 | — |
| noRealText | 13735 | 1 | — |
| infiniteText | 13736 | 1 | — |
| symInfo | 13742 | 14 | — |
| curveLength | 13759 | 24 | — |
| computeLength | 13786 | 61 | — |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildArea2d | 13853 | 56 | — |
| syncAreaBox | 13910 | 8 | — |
| setAreaOpen | 13920 | 11 | — |
| revToggled | 13933 | 11 | — |
| revFailed | 13952 | 6 | — |
| revLit | 13958 | 1 | — |
| revTo3d | 13959 | 25 | — |
| revHint | 13986 | 5 | — |
| revReady | 13993 | 7 | — |
| buildShapes | 14004 | 27 | — |
| buildShapes2d | 14031 | 1 | — |
| drawShape2d | 14034 | 10 | — |
| areaFunctionsChanged | 14045 | 19 | — |
| areaG | 14064 | 1 | — |
| areaGExpr | 14065 | 1 | — |
| areaTyped | 14069 | 1 | — |
| areaPairChanged | 14070 | 64 | — |
| areaEdgeMoved | 14137 | 16 | — |
| findCrossings | 14155 | 32 | — |
| niceNumber | 14189 | 14 | — |
| short | 14203 | 1 | — |
| numberPart | 14205 | 4 | — |
| splitRoots | 14210 | 8 | — |
| computeArea | 14221 | 9 | — |
| areaKey | 14231 | 4 | — |
| showAreaMode | 14235 | 7 | — |
| setAreaMode | 14242 | 11 | — |
| revealArea | 14254 | 9 | — |
| computeAreaOnly | 14264 | 72 | — |
| numberPartVec | 14336 | 1 | — |
| seriesY | 14339 | 11 | — |
| drawArea | 14350 | 88 | — |
| fmtK | 14439 | 5 | — |
| revState | 14445 | 4 | — |
| revUndoable | 14449 | 12 | — |
| revRestore | 14461 | 7 | — |
| revOpen | 14469 | 1 | — |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| revParen | 14488 | 1 | — |
| revMinus | 14489 | 1 | — |
| revPretty | 14491 | 1 | — |
| revArc | 14494 | 8 | — |
| revAt | 14503 | 1 | — |
| revSolve | 14506 | 8 | — |
| revCuts | 14518 | 33 | — |
| revSamplesOf | 14552 | 6 | — |
| revPieces | 14559 | 5 | — |
| revIntegral | 14567 | 19 | — |
| revConst | 14587 | 5 | — |
| revSolid | 14597 | 3 | — |
| revWashers | 14601 | 54 | — |
| pieceCuts | 14656 | 1 | — |
| revShells | 14658 | 137 | — |
| revSymmetric | 14796 | 13 | — |
| computeSections | 14823 | 76 | — |
| buildRevolution | 14902 | 139 | — |
| revPappus | 15044 | 30 | — |
| revRow | 15076 | 11 | — |
| revShow | 15089 | 4 | — |
| revCurves | 15105 | 1 | — |
| canTurn | 15106 | 1 | — |
| noFnReason | 15108 | 11 | — |
| syncCurveMode | 15120 | 11 | — |
| curveSolidExprs | 15133 | 6 | — |
| radValue | 15140 | 4 | — |
| radText | 15144 | 5 | — |
| curveSolidShape | 15155 | 204 | — |
| curveEnd | 15361 | 16 | — |
| computeCurveSolid | 15378 | 163 | iRad |
| curveSurfRows | 15544 | 18 | — |
| noSurfText | 15562 | 1 | — |
| halfAngleSpeed | 15565 | 22 | — |
| halfAnglePieces | 15589 | 18 | — |
| curveSpeed | 15609 | 5 | — |
| drawCurveSolid | 15616 | 23 | — |
| curveSolid3d | 15641 | 11 | — |
| curveSolidModel | 15654 | 64 | — |
| computeRevolution | 15720 | 111 | — |
| drawRevAxis | 15833 | 28 | — |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| partialOf | 15868 | 13 | — |
| buildPartial3d | 15881 | 29 | — |
| partialSurfacesChanged | 15910 | 8 | — |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SHAPES3D | 15932 | 1 | — |
| shapeTo3d | 15934 | 7 | — |
| buildVolume3d | 15941 | 141 | — |
| volumeAuto | 16084 | 10 | — |
| volumeAndSurface | 16096 | 5 | — |
| drawSphere | 16103 | 25 | — |
| clearVolume | 16129 | 8 | — |
| setVolumeShade | 16139 | 14 | — |
| solidNow | 16161 | 7 | — |
| showSolidValues | 16168 | 17 | — |
| solidRefresh | 16186 | 4 | — |
| closeVolumeBox | 16191 | 6 | — |
| volumeSurfacesChanged | 16198 | 30 | — |
| volumeSetup | 16229 | 10 | — |
| realRegion | 16249 | 9 | — |
| findRealRegion | 16258 | 58 | — |
| signChanges | 16317 | 9 | — |
| polar | 16326 | 1 | — |
| regionExpr | 16329 | 6 | — |
| regionNumeric | 16337 | 10 | — |
| regionDigits | 16348 | 1 | — |
| regionExact | 16354 | 1 | — |
| regionIntegral | 16357 | 9 | — |
| aboutValue | 16367 | 1 | — |
| computeVolume | 16370 | 32 | — |
| encOffer | 16405 | 9 | — |
| computeSurface | 16416 | 64 | — |
| encD | 16503 | 1 | — |
| encGrid | 16505 | 5 | — |
| encParts | 16511 | 22 | — |
| encEdge | 16535 | 14 | — |
| nearSimples | 16550 | 12 | — |
| nearSimple | 16562 | 1 | — |
| shiftSq | 16564 | 1 | — |
| encValues | 16566 | 1 | — |
| encRound | 16568 | 39 | — |
| encRect | 16609 | 33 | — |
| encSum | 16644 | 28 | — |
| encNumeric | 16674 | 6 | — |
| encText | 16681 | 12 | — |
| encExpr | 16695 | 13 | — |
| encIntegral | 16710 | 20 | — |
| encRegion | 16733 | 34 | — |
| computeEnclosed | 16768 | 72 | — |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| AND_WORD | 16857 | 1 | — |
| CUS_DEF | 16858 | 2 | — |
| parseIneqs | 16872 | 16 | — |
| cusP | 16889 | 1 | — |
| customRegion | 16891 | 97 | — |
| ineqPieces | 16990 | 69 | — |
| tsGrid | 17062 | 17 | — |
| TS_T | 17079 | 1 | — |
| TS_W | 17079 | 1 | — |
| pieceExpr | 17081 | 7 | — |
| pieceGrid | 17088 | 14 | — |
| pieceText | 17103 | 7 | — |
| cusBest | 17111 | 4 | — |
| cusIntegral | 17117 | 32 | — |
| cusGridIntegral | 17151 | 9 | — |
| cusShade | 17161 | 10 | — |
| computeCustom | 17172 | 80 | — |
| encFits | 17256 | 1 | — |
| plotExprs | 17262 | 17 | — |
| plotNote | 17280 | 12 | — |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| sampleExprs | 17353 | 1 | — |
| thumbContext | 17355 | 8 | — |
| thumbCurve | 17364 | 25 | — |
| thumb2d | 17389 | 29 | — |
| thumb3d | 17420 | 65 | — |
| buildSamples | 17486 | 17 | — |
| seeGraphFrom | 17506 | 13 | — |
| drawSample2d | 17519 | 4 | — |
| lnum | 17530 | 1 | — |
| lessonDot | 17531 | 6 | — |
| fact | 17537 | 1 | — |
| lessonKey | 17587 | 1 | — |
| drawLesson2d | 17588 | 5 | — |
| lessonUpdate | 17594 | 23 | — |
| lessonKeep | 17618 | 9 | — |
| drawSample3d | 17627 | 18 | — |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| VIEWS3D | 17658 | 6 | — |
| resetView3d | 17665 | 1 | — |
| endTurn3d | 17668 | 6 | — |
| setView3d | 17675 | 17 | — |
| closeViewMenu3d | 17693 | 4 | — |
| toggleViewMenu3d | 17697 | 13 | — |
| viridis | 17712 | 5 | — |
| hexRgb | 17717 | 1 | — |
| build3d | 17718 | 174 | — |
| zRange3d | 17893 | 11 | — |
| openPlot3dWith | 17906 | 49 | — |
| endRev3d | 17956 | 6 | — |
| showBack3d | 17964 | 9 | — |
| openSolid3d | 17980 | 32 | — |
| showModel3d | 18014 | 16 | — |
| realHost | 18032 | 1 | — |
| syncRealRow | 18033 | 5 | — |
| loadReal | 18039 | 5 | realLoading |
| realMesh | 18046 | 11 | — |
| realTexts | 18058 | 5 | — |
| openReal | 18063 | 11 | — |
| realArrived | 18078 | 18 | realLast |
| syncSecRow | 18097 | 16 | — |
| syncSeeRow | 18118 | 47 | — |
| seeSomething | 18168 | 10 | — |
| labText | 18179 | 1 | — |
| levelStep | 18182 | 1 | — |
| syncLevelRow | 18183 | 9 | — |
| setLevel3d | 18194 | 13 | — |
| modelValuesChanged | 18209 | 4 | — |
| startFill | 18214 | 17 | — |
| endModel3d | 18233 | 13 | — |
| nearLevel3d | 18248 | 16 | — |
| DIG_KINDS | 18277 | 1 | — |
| DIG_DEF | 18279 | 1 | — |
| digEngineMax | 18281 | 1 | — |
| digits | 18283 | 9 | — |
| digitsGroupChanged | 18293 | 1 | — |
| digSpecPic | 18297 | 5 | — |
| digRound | 18304 | 29 | — |
| digText | 18334 | 8 | — |
| digPic | 18343 | 1 | — |
| geoKind | 18345 | 1 | — |
| csvNum | 18347 | 1 | — |
| digitsChanged | 18351 | 8 | — |
| digitsGroupRows | 18363 | 79 | — |
| points3dData | 18443 | 7 | — |
| sliderRedraw3d | 18452 | 15 | — |
| frame3d | 18468 | 7 | — |
| compute3d | 18475 | 161 | — |
| legend3d | 18639 | 22 | — |
| joinedSolid | 18666 | 25 | — |
| mirroredPairs | 18695 | 18 | — |
| meetMirrored | 18716 | 11 | — |
| withPairs | 18728 | 10 | — |
| solidColors | 18741 | 5 | — |
| refineClips | 18754 | 56 | — |
| batchOf | 18814 | 1 | — |
| rimJobs | 18817 | 12 | — |
| specRims | 18846 | 73 | — |
| guessRims | 18924 | 25 | — |
| refineRims | 18955 | 35 | — |
| refineMirrored | 18997 | 38 | — |
| keepEqual3d | 19043 | 4 | — |
| keepRims3d | 19050 | 6 | — |
| rimsKept | 19056 | 9 | — |
| setEqual3d | 19065 | 5 | — |
| equal3dNow | 19070 | 6 | — |
| clearMark3d | 19076 | 1 | — |
| zoom3d | 19077 | 1 | — |
| requestDraw3d | 19078 | 1 | — |
| cssRgb | 19082 | 1 | — |
| mixRgb | 19083 | 1 | — |
| hslRgb | 19084 | 4 | — |
| volumeColor | 19092 | 31 | — |
| triBuf | 19144 | 12 | — |
| lampMap | 19168 | 50 | — |
| lampLit | 19225 | 28 | — |
| boxBlur | 19255 | 16 | — |
| floorShadow | 19286 | 23 | — |
| lampInBox | 19310 | 4 | — |
| floorLayer | 19317 | 54 | — |
| smoothStep | 19372 | 1 | — |
| surfacePaint | 19379 | 177 | — |
| matLook | 19590 | 9 | — |
| gl3dGroups | 19609 | 41 | — |
| gl3dWanted | 19652 | 1 | — |
| devFlag | 19655 | 1 | — |
| gl3dReady | 19656 | 1 | — |
| gl3dHide | 19658 | 1 | — |
| techBadgeText | 19662 | 6 | — |
| techBadge3d | 19668 | 14 | — |
| gl3dInit | 19783 | 47 | — |
| gl3dPeelTargets | 19831 | 11 | — |
| gl3dPaint | 19851 | 133 | — |
| parabolaSlope | 19986 | 9 | — |
| gridNormals | 19999 | 41 | — |
| rimModel | 20056 | 101 | — |
| liquidMesh | 20177 | 161 | — |
| rasterTri | 20342 | 34 | — |
| liquidPaint | 20385 | 195 | EXPT |
| startGrow | 20585 | 21 | — |
| showAngle3d | 20606 | 1 | — |
| setAngle3d | 20608 | 8 | — |
| shadowCrossFade | 20619 | 13 | — |
| turnShadow | 20638 | 16 | — |
| newMesh | 20669 | 1 | — |
| pp | 20671 | 1 | — |
| lineSeg | 20674 | 5 | — |
| curveSeg | 20681 | 8 | — |
| arcSeg | 20691 | 5 | — |
| earClip | 20698 | 32 | — |
| revolve | 20736 | 39 | — |
| profileOutline | 20776 | 7 | — |
| scaleMesh | 20784 | 5 | — |
| extrude | 20791 | 30 | — |
| rgbCss | 20821 | 1 | — |
| modelColors | 20823 | 5 | — |
| headPts | 20830 | 5 | — |
| pfSimplify | 20847 | 14 | — |
| profileModel | 20861 | 67 | — |
| shapeModel | 20936 | 110 | — |
| tankModel | 21051 | 69 | — |
| standingLiquid | 21121 | 26 | — |
| lyingLiquid | 21150 | 50 | — |
| meshToTris | 21203 | 20 | — |
| glassPaint | 21228 | 58 | — |
| seamPath | 21287 | 9 | — |
| modelOverlay | 21299 | 251 | — |
| modelData | 21551 | 4 | — |
| draw3d | 21555 | 782 | — |
| buildMeasure3d | 22338 | 13 | — |
| measTap3d | 22351 | 21 | — |
| pick3d | 22372 | 25 | — |
| setup3dGestures | 22403 | 102 | — |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| HEAD_TYPES | 22623 | 1 | — |
| HEAD_MORE | 22624 | 1 | — |
| headGeo | 22626 | 8 | — |
| glPiece | 22635 | 1 | — |
| glSum | 22636 | 1 | — |
| circleSeg | 22638 | 1 | — |
| headVolume | 22641 | 1 | — |
| headStanding | 22642 | 6 | — |
| headLying | 22648 | 10 | — |
| headTank | 22659 | 1 | — |
| headTankV | 22660 | 13 | — |
| headTankTop | 22673 | 1 | — |
| headSizes | 22706 | 12 | — |
| headRow | 22718 | 19 | — |
| tankHeadPic | 22738 | 19 | — |
| tankPic | 22761 | 22 | — |
| gaussLegendre | 22785 | 17 | — |
| ellipsoidAreaNum | 22806 | 13 | — |
| ellipsoidArea | 22821 | 13 | — |
| tankTop | 22841 | 1 | — |
| geoValue | 22866 | 7 | — |
| geoSizeProblem | 22876 | 22 | — |
| geoProblem | 22899 | 26 | — |
| openShapes | 22928 | 512 | — |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| PF_EX | 23449 | 5 | — |
| PF_ROWS200 | 23455 | 1 | — |
| pfPoints | 23457 | 16 | — |
| pfShape | 23474 | 57 | — |
| pfExact | 23532 | 2 | — |
| pfDensity | 23535 | 12 | — |
| openProfileTool | 23547 | 186 | — |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| shareApi | 23740 | 1 | — |
| legendWords | 23743 | 1 | — |
| shareMark | 23746 | 1 | — |
| shareFull | 23747 | 1 | — |
| graphPng | 23748 | 25 | — |
| drawMark | 23774 | 5 | — |
| wrapText | 23781 | 12 | — |
| cardCanvas | 23793 | 8 | — |
| answerPng | 23802 | 19 | — |
| tablePng | 23822 | 22 | — |
| shareData | 23845 | 6 | — |
| shareGraph2d | 23851 | 4 | — |
| shareGraph3d | 23855 | 16 | sheetResolve |
| gif3d | 23874 | 35 | — |
| gifEncode | 23912 | 43 | — |
| gifLzw | 23956 | 18 | — |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| stlShow | 23990 | 1 | — |
| meshNew | 23992 | 1 | — |
| meshPt | 23993 | 6 | — |
| meshTri | 23999 | 1 | — |
| meshRevolve | 24001 | 10 | — |
| meshLoft | 24013 | 12 | — |
| meshDone | 24026 | 12 | — |
| meshVolume | 24038 | 9 | — |
| meshCheck | 24049 | 18 | — |
| stlText | 24068 | 12 | — |
| polySimplify | 24081 | 20 | — |
| stlSamples | 24103 | 5 | — |
| stlAt | 24110 | 11 | — |
| stlGrid | 24122 | 1 | — |
| stlMeridians | 24127 | 44 | — |
| stlSections | 24172 | 25 | — |
| stlProfilePoly | 24200 | 13 | — |
| stlBuild | 24215 | 35 | — |
| openStlSheet | 24252 | 55 | savingWhat, sheetResolve |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSections | 24320 | 208 | — |
| showSphere | 24529 | 8 | — |

### user definitions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| userDefs | 24550 | 14 | — |
| noteNames | 24565 | 10 | — |
| defineAgain | 24577 | 20 | — |
| openDefs | 24597 | 148 | — |
| updateVarsBtn | 24746 | 7 | — |
| invalidateCatalogs | 24754 | 15 | sugData, sugLoading |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtTime | 24772 | 9 | — |
| openRates | 24781 | 27 | ratesTime |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| histFiltered | 24815 | 1 | — |
| openHistSearch | 24822 | 11 | histQuery |
| closeHistSearch | 24833 | 10 | histQuery |
| filterHistory | 24843 | 16 | — |
| openHistSelect | 24878 | 15 | histSel, selLast |
| closeHistSelect | 24893 | 11 | histSel, selSeq |
| toggleSelected | 24904 | 10 | selLast |
| selectRange | 24915 | 10 | selLast |
| updateSelected | 24925 | 33 | selSeq |
| answerNumber | 24961 | 12 | — |
| valueNumber | 24974 | 5 | — |
| numbersOf | 24981 | 12 | — |
| selMore | 24993 | 29 | — |
| numbersTo | 25023 | 5 | — |
| copySelected | 25028 | 6 | — |
| sheetNumber | 25039 | 4 | — |
| tableAnswer | 25043 | 10 | — |
| tableExpr | 25056 | 5 | — |
| copySelectedTable | 25061 | 24 | — |
| promptSheet | 25086 | 19 | sheetResolve |

### memory keys

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| buildMemRow | 25111 | 12 | — |
| showMemory | 25123 | 4 | — |
| memOp | 25127 | 16 | memory |

### what is new

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statsWith | 25174 | 6 | — |
| NEWS | 25183 | 11 | — |
| tryTextbook | 25195 | 5 | — |
| closeNews | 25202 | 1 | newsCard |
| showNews | 25203 | 20 | newsCard, newsShown |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| DIGIT_SCREENS | 25238 | 19 | — |
| inGroup | 25261 | 1 | — |
| digitScreen | 25262 | 1 | — |
| digitsChosen | 25265 | 10 | — |
| digitsIsChanged | 25276 | 1 | — |
| digitsMax | 25278 | 4 | — |
| regionCurrency | 25307 | 9 | — |
| currencyDecimals | 25317 | 4 | — |
| MONEY | 25322 | 1 | moneyCur |
| roundDigits | 25331 | 48 | — |
| jsDigits | 25381 | 1 | — |
| groupedNum | 25383 | 12 | — |
| digitsRule | 25399 | 6 | — |
| digitsMark | 25408 | 1 | digitsSeen |
| fmtDigits | 25416 | 9 | — |
| fmtDigitsDec | 25428 | 9 | — |
| shownBefore | 25440 | 14 | — |
| seenExact | 25456 | 1 | — |
| rowDigits | 25459 | 1 | — |
| decimalsOf | 25465 | 5 | — |
| digitsPrecision | 25474 | 9 | — |
| shownRule | 25484 | 5 | — |
| digitsText | 25495 | 21 | — |
| digitsAuto | 25518 | 21 | — |
| digitsDesc | 25539 | 1 | — |
| digitsNow | 25540 | 13 | — |
| digitsClearAll | 25554 | 4 | — |
| screenDigitsChanged | 25560 | 5 | — |
| digitsButton | 25566 | 11 | — |
| digitsSheet | 25581 | 93 | sheetResolve |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fmtNum | 25681 | 8 | — |
| boxNum | 25701 | 3 | — |
| decOf | 25709 | 3 | — |
| decAlign | 25712 | 1 | — |
| decAdd | 25713 | 1 | — |
| decMul | 25714 | 1 | — |
| decNeg | 25715 | 1 | — |
| decCmp | 25716 | 1 | — |
| decDivText | 25719 | 7 | — |
| decText | 25728 | 6 | — |
| decShown | 25734 | 1 | — |
| nfKey | 25739 | 1 | — |
| nfOf | 25740 | 1 | — |
| swapNumFmt | 25741 | 7 | — |
| numBox | 25750 | 1 | — |
| boxReading | 25755 | 9 | — |
| plainNum | 25765 | 1 | — |
| convertBox | 25772 | 23 | — |
| boxLines | 25796 | 1 | — |
| heldBox | 25799 | 12 | — |
| toolSaved | 25816 | 18 | — |
| exprNum | 25839 | 1 | — |
| exprIn | 25840 | 1 | — |
| fmtMoney | 25845 | 1 | — |
| coreMoney | 25848 | 1 | — |
| settingsNow | 25851 | 1 | — |
| moneyStepText | 25855 | 1 | — |
| moneyScale | 25856 | 1 | — |
| numFmtTools | 25867 | 19 | — |
| simpleTool | 25886 | 209 | — |
| showTable | 26097 | 15 | — |
| saveTableCsv | 26113 | 17 | savingWhat |
| ROUNDING | 26139 | 1 | — |
| unitWord | 26140 | 1 | — |
| unitButtons | 26144 | 9 | — |
| addUnit | 26156 | 12 | — |
| openPriceTool | 26170 | 61 | — |
| openPercentTool | 26232 | 25 | — |
| openUnitPriceTool | 26261 | 66 | — |
| splitExact | 26335 | 13 | — |
| openSplitTool | 26348 | 32 | — |
| openLoanTool | 26381 | 60 | — |
| yearLabel | 26444 | 1 | — |
| openSavingsTool | 26446 | 30 | — |
| investLine | 26482 | 4 | — |
| priceAuto | 26489 | 1 | — |
| money | 26491 | 1 | — |
| signed | 26492 | 1 | — |
| shares | 26493 | 1 | — |
| floorMoneyE | 26495 | 1 | — |
| floorMoney | 26496 | 1 | — |
| feeOf | 26498 | 8 | — |
| countExact | 26510 | 6 | — |
| shareCount | 26516 | 1 | — |
| countRatio | 26519 | 1 | — |
| countMsg | 26520 | 1 | — |
| openPnlTool | 26524 | 52 | — |
| buyLine | 26578 | 9 | — |
| buyLines | 26587 | 9 | — |
| openAvgCostTool | 26597 | 84 | — |
| openMarginTool | 26687 | 66 | — |
| openPosSizeTool | 26755 | 41 | — |
| openYieldTool | 26798 | 68 | — |
| openCarryTool | 26867 | 33 | — |
| fxRate | 26904 | 6 | — |
| openFxStockTool | 26910 | 50 | — |
| eraOf | 26964 | 4 | — |
| isToday | 26971 | 1 | — |
| parseDate | 26973 | 20 | — |
| dayNum | 26993 | 1 | — |
| fromDay | 26994 | 1 | — |
| WEEK | 26995 | 1 | — |
| dateText | 26997 | 1 | — |
| dateIn | 27000 | 1 | — |
| openDateTool | 27001 | 45 | — |
| parseHM | 27047 | 15 | — |
| hmText | 27062 | 1 | — |
| ampm12 | 27066 | 5 | — |
| ampm12Ask | 27072 | 6 | — |
| openTimeTool | 27078 | 38 | — |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| fuelTo | 27124 | 1 | — |
| fuelFrom | 27125 | 1 | — |
| CONV_KINDS | 27128 | 6 | — |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| statTableOk | 27147 | 2 | — |
| STAT_EX | 27149 | 5 | — |
| statNum | 27155 | 12 | — |
| statNumAll | 27170 | 5 | — |
| statVal | 27177 | 9 | — |
| statPlain | 27191 | 14 | — |
| statTextTo | 27210 | 10 | — |
| statsTextsTo | 27222 | 10 | — |
| statsAmbiguous | 27233 | 10 | — |
| statCsvRows | 27247 | 14 | — |
| statMedian | 27261 | 1 | — |
| statSum | 27265 | 5 | — |
| statOne | 27271 | 17 | — |
| allSame | 27291 | 1 | — |
| statLine | 27294 | 17 | — |
| statR2 | 27313 | 10 | — |
| statModels | 27324 | 104 | — |
| NOTE_EX | 27443 | 5 | — |
| noteExpand | 27453 | 14 | — |
| slipKey | 27495 | 1 | — |
| notePasteRead | 27497 | 155 | — |
| importDecode | 27667 | 16 | — |
| importCsvRows | 27684 | 18 | — |
| noteOwnTable | 27705 | 7 | — |
| importParse | 27713 | 33 | — |
| importFailText | 27746 | 9 | — |
| messageSheet | 27757 | 12 | sheetResolve |
| importArrived | 27772 | 73 | statImport |
| openImportFile | 27847 | 17 | importPicker |
| noteRenumber | 27872 | 1 | — |
| NOTE_TABLE_EX | 27878 | 2 | — |
| noteWord | 27881 | 1 | — |
| noteUses | 27883 | 9 | — |
| openNotesTool | 27892 | 643 | savingWhat, statImport |
| statLgamma | 28540 | 9 | — |
| DISTS | 28550 | 7 | — |
| distCheck | 28559 | 7 | — |
| distPdf | 28567 | 14 | — |
| distMoments | 28582 | 7 | — |
| distRange | 28589 | 8 | — |
| distExpr | 28600 | 9 | — |
| distDiscreteQuantile | 28617 | 41 | — |
| binomExactAtLeast | 28660 | 27 | — |
| chartCanvas | 28688 | 15 | — |
| niceTicks | 28704 | 8 | — |
| tickNum | 28712 | 1 | — |
| binStep | 28716 | 10 | — |
| statPoly | 28727 | 20 | — |
| STAT_CURVE_SHORT | 28748 | 1 | — |
| fitLocked | 28750 | 1 | — |
| openStatsTool | 28751 | 681 | sheetResolve, statImport, statsFmtTo |
| openConverter | 29432 | 157 | — |

### tools

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| toolNorm | 29795 | 1 | — |
| toolMatches | 29796 | 6 | — |
| toolTexts | 29807 | 13 | toolTextsLoading |
| loadIT | 29821 | 1 | — |
| loadIT0 | 29822 | 11 | itLoading |
| toolMoment | 29838 | 1 | — |
| toolCopy | 29839 | 1 | — |
| toolKeep | 29840 | 1 | — |
| toolMemo | 29842 | 1 | — |
| toolMemoTable | 29843 | 1 | — |
| itApi | 29844 | 8 | — |
| loadCAD | 29854 | 1 | — |
| loadCAD0 | 29855 | 6 | cadLoading |
| cadApi | 29861 | 12 | — |
| openCAD | 29873 | 4 | — |
| pickCad | 29879 | 20 | cadPicker |
| cadTool | 29904 | 8 | — |
| cadArrived | 29912 | 26 | cadSeq |
| loadAR | 29940 | 1 | — |
| loadAR0 | 29941 | 5 | arLoading |
| arApi | 29948 | 7 | arDrawnLast |
| openAR | 29955 | 3 | — |
| loadTech | 29960 | 5 | techLoading |
| jsonOf | 29965 | 1 | — |
| techApi | 29966 | 23 | — |
| openTech | 29989 | 3 | — |
| addToolLine | 29994 | 11 | histPinned |
| openToolLine | 30005 | 1 | — |
| itKindOf | 30010 | 10 | — |
| itWork | 30020 | 4 | — |
| itPreview | 30025 | 8 | itSeq |
| itCommit | 30033 | 6 | — |
| updateItBand | 30042 | 16 | itBand, itBandKind |
| openIT | 30058 | 3 | — |
| useTool | 30061 | 11 | — |
| toolRow | 30072 | 5 | — |
| openTools | 30077 | 34 | — |
| PH_CATS | 30120 | 2 | — |
| PV | 30123 | 23 | — |
| PHYS | 30148 | 144 | — |
| sigDigits | 30293 | 8 | — |
| sigRound | 30303 | 13 | — |
| unitShow | 30317 | 1 | — |
| supNum | 30318 | 1 | — |
| unitDim | 30321 | 8 | — |
| physValue | 30331 | 11 | — |
| physParse | 30343 | 6 | — |
| physSolve | 30350 | 40 | — |
| openPhysicsTool | 30390 | 185 | — |
| PR_UNITS | 30583 | 1 | — |
| PR_LEVELS | 30584 | 1 | — |
| prRng | 30587 | 5 | — |
| prGcd | 30592 | 1 | — |
| prQ | 30593 | 1 | — |
| prQtext | 30594 | 1 | — |
| prPoly | 30597 | 9 | — |
| prMake | 30607 | 75 | — |
| prSteps | 30683 | 1 | — |
| prAsk | 30684 | 6 | — |
| prAnswer | 30691 | 8 | — |
| prParts | 30700 | 7 | — |
| prJudge | 30708 | 23 | — |
| prHint | 30732 | 11 | — |
| prRedo | 30743 | 1 | — |
| prRedoAdd | 30744 | 1 | — |
| prRedoDel | 30745 | 1 | — |
| PR_IT_UNITS | 30749 | 2 | — |
| prIsIT | 30751 | 1 | — |
| prSub | 30752 | 1 | — |
| prGroup4 | 30753 | 1 | — |
| prMakeIT | 30754 | 76 | — |
| prAskIT | 30830 | 26 | — |
| prAnswerIT | 30856 | 12 | — |
| prJudgeIT | 30868 | 18 | — |
| prHintIT | 30887 | 25 | — |
| IT_FIELDS | 30915 | 32 | — |
| itGoName | 31063 | 6 | — |
| itGo | 31069 | 4 | — |
| itIndexInto | 31074 | 23 | — |
| openITIndex | 31097 | 12 | — |
| prPrintPage | 31111 | 13 | — |
| prPrint | 31124 | 10 | prLastPrint |
| openPracticeTool | 31134 | 107 | — |
| LEARN_CARDS | 31244 | 74 | — |
| LEARN_LEVELS | 31328 | 1 | — |
| cardOf | 31337 | 1 | — |
| levelName | 31338 | 1 | — |
| openLearn | 31339 | 29 | — |
| cardGraph | 31369 | 34 | — |
| cardExample | 31404 | 18 | — |
| cardSection | 31422 | 1 | — |
| openCard | 31424 | 34 | — |
| autoArgs | 31459 | 10 | — |
| openAutoCard | 31469 | 27 | — |
| keyWhere | 31500 | 8 | — |
| howShown | 31508 | 1 | — |
| howGo | 31509 | 1 | — |
| howRow | 31510 | 9 | — |
| cardForLine | 31520 | 24 | — |
| cardKeys | 31545 | 1 | — |
| cardHow | 31550 | 7 | — |
| lsE | 31558 | 1 | — |
| lsS | 31559 | 1 | — |
| lessonFill | 31570 | 10 | — |
| prHow | 31581 | 1 | — |
| unitSheet | 31584 | 10 | — |
| newestLine | 31597 | 1 | — |
| openToolId | 31598 | 1 | — |
| open3dTry | 31599 | 7 | — |
| needLine | 31606 | 1 | — |
| APP_CARDS | 31607 | 36 | — |
| openAppCard | 31643 | 9 | — |
| ownFormulas | 31662 | 4 | — |
| openAreaTool | 31667 | 7 | — |
| openRevolutionTool | 31675 | 7 | — |

### lists

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| listTabs | 31687 | 8 | — |
| openLists | 31695 | 6 | — |
| recalcWithDigits | 31705 | 38 | — |

### result actions

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| beforeNote | 31758 | 2 | — |
| copyActs | 31760 | 1 | — |
| valueSheet | 31761 | 6 | — |
| resultSheet | 31769 | 12 | — |
| shownToEngine | 31783 | 7 | — |
| keepResult | 31795 | 36 | histPinned |

### settings

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| openSettings | 31945 | 198 | S, lastSaved |
| settingsChanged | 32143 | 31 | groupShown, mathShown, page, page2, wrapShown |
| updateChips | 32176 | 10 | — |
| fitBar | 32190 | 8 | — |
| setPrecisionNow | 32201 | 10 | — |
| precisionSheet | 32212 | 14 | — |
| cycle | 32226 | 7 | — |

### about

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| rateApp | 32252 | 5 | — |
| shareApp | 32258 | 6 | — |
| sendFeedback | 32266 | 9 | — |
| openAbout | 32275 | 51 | — |
| loadLicenses | 32327 | 10 | — |
| openLicenses | 32337 | 26 | — |

### Pro

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| proPrompt | 32370 | 36 | sheetResolve |
| termsNotice | 32407 | 5 | — |
| openTerms | 32415 | 1 | — |
| cautionLine | 32421 | 4 | — |
| joinSentences | 32426 | 4 | — |
| PRO_FIXED | 32431 | 7 | — |
| PRO_PHOTO_LANG | 32443 | 1 | — |
| PRO_LINE | 32445 | 24 | — |
| PRO_INFO | 32470 | 32 | — |
| proFeatures | 32506 | 7 | — |
| proIco | 32536 | 6 | — |
| freeFeatures | 32543 | 6 | — |
| openPro | 32549 | 7 | — |
| proStrip | 32560 | 18 | — |
| fillPro | 32578 | 78 | — |
| buyPro | 32656 | 4 | — |
| restorePro | 32660 | 5 | — |
| proChanged | 32666 | 11 | PRO |

### export

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| historyCsv | 32682 | 30 | — |
| plainNumber | 32713 | 5 | — |
| clearHistImport | 32726 | 4 | histImport |
| importHistory | 32730 | 6 | histImport |
| fitFormOk | 32750 | 1 | — |
| histArith | 32751 | 15 | — |
| histValueOk | 32766 | 1 | — |
| histDec | 32774 | 1 | — |
| histKindCell | 32778 | 1 | — |
| histSolFits | 32784 | 7 | — |
| histValueFits | 32793 | 13 | — |
| histToolFromFile | 32810 | 15 | — |
| histKeyExpr | 32826 | 1 | — |
| histFromComma | 32828 | 7 | — |
| histFromFile | 32839 | 6 | — |
| histExprFromFile | 32848 | 4 | — |
| histMinute | 32854 | 1 | — |
| histFileSame | 32867 | 21 | — |
| histAnswerKey | 32891 | 6 | — |
| histSameLine | 32897 | 7 | — |
| renumberRead | 32908 | 12 | histNo |
| histTimeFromFile | 32921 | 6 | — |
| parseHistoryFile | 32928 | 65 | — |
| histCsvKey | 32998 | 1 | — |
| readHistoryFile | 33005 | 63 | histPinned |
| exportHistory | 33068 | 15 | — |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| quickApi | 33089 | 5 | — |
| quickLabels | 33094 | 7 | — |
| syncWidget | 33102 | 9 | widgetSent |
| syncQuick | 33112 | 5 | — |
| quickRow | 33118 | 6 | — |
| quickMatches | 33127 | 5 | — |
| openQuickSheet | 33145 | 29 | sheetResolve |
| quickSteps | 33175 | 22 | sheetResolve |
| quickAnswer | 33198 | 7 | — |
| fileSaved | 33205 | 14 | savingWhat |

### back/pause

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| RESET_PARTS | 33240 | 7 | — |
| resetKeys | 33251 | 14 | — |
| resetSheet | 33265 | 23 | sheetResolve |
| undoKept | 33290 | 12 | — |
| undoReady | 33304 | 4 | — |
| UNDO_FULL | 33308 | 2 | — |
| ENGINE_WAIT | 33310 | 1 | — |
| undoAfterFailure | 33313 | 7 | — |
| resetAll | 33320 | 29 | histNo |
| deleteUserDefs | 33350 | 5 | — |
| putBackDefs | 33356 | 10 | — |
| resetUndo | 33366 | 20 | — |
| BACKUP_PARTS | 33426 | 7 | — |
| backupPartOf | 33435 | 9 | — |
| plainObj | 33444 | 1 | — |
| nameOk | 33446 | 1 | — |
| textOk | 33447 | 1 | — |
| defVarOk | 33448 | 1 | — |
| defFuncOk | 33449 | 1 | — |
| backupValue | 33451 | 38 | — |
| backupCheck | 33492 | 45 | — |
| utf8Size | 33539 | 10 | — |
| megabytes | 33549 | 1 | — |
| groupedInt | 33550 | 1 | — |
| backupOver | 33552 | 35 | — |
| backupData | 33588 | 23 | — |
| backupExport | 33611 | 35 | savingWhat |
| backupSaved | 33647 | 12 | — |
| backupImportPick | 33661 | 18 | backupPicker |
| backupFailText | 33679 | 13 | — |
| backupArrived | 33693 | 7 | — |
| backupSheet | 33701 | 25 | sheetResolve |
| backupApply | 33727 | 45 | — |
| closeBackupTip | 33776 | 1 | backupTip |
| maybeBackupTip | 33777 | 21 | backupTip |

### boot

| 関数 | 行 | 長さ | 書く変数 |
|---|---|---|---|
| SKINS | 33810 | 3 | — |
| activeSkin | 33813 | 1 | — |
| skinFace | 33815 | 6 | — |
| openSettingAt | 33822 | 8 | — |
| openThemes | 33831 | 5 | — |
| closeSkinTip | 33841 | 1 | skinTip |
| maybeSkinTip | 33842 | 21 | skinTip |
| tellBars | 33866 | 8 | barsTold |
| applyKeyHints | 33876 | 7 | — |
| addKeyHint | 33884 | 4 | — |
| syncKeyHints | 33888 | 6 | — |
| fitKeyHints | 33896 | 13 | — |
| applyTheme | 33910 | 23 | appearanceTold, skinShown |
| autoUpdateRates | 33941 | 17 | ratesTime |
| localizeStatic | 33965 | 20 | — |
| chooseLanguage | 33988 | 5 | — |
| langAutoLabel | 33994 | 5 | — |
| langAutoNote | 33999 | 1 | — |
| setLanguage | 34000 | 25 | — |
| boot | 34049 | 28 | — |
| startupMark | 34082 | 8 | — |
| startEngine | 34090 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime |
