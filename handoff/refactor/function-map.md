# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,769、ページの関数の一番上の関数 1,825、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25072 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33310 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32305 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26492 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6011 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34233 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24816 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27947 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30090 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15139 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37095 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18524 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27162 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23901 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9998 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21207 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35384 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22894 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21979 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18747 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12517 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23693 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31898 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28386 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19311 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35079 | 146 | tools | 0480-tools-1.js |
| revShells | 18003 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18267 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5307 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15843 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12687 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1953 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2948 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1774 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11740 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1960 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2453 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28567 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9106 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2915 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28686 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32177 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1957 | 61 | 2 | keepLine, releaseKept |
| histSel | 1934 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1962 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| sugData | 13879 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1936 | 5 | 2 | memAdd, memOp |
| backupTip | 39295 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1934 | 4 | 2 | closeNews, showNews |
| fromBand | 1963 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5933 | 4 | 2 | commit, commitWork |
| stopping | 5933 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39360 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1934 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1962 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2033 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| livePending | 1961 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3748 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5933 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13200 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13879 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37989 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38603 | 1 | 2 | fileSaved, saveText |
| S | 966 | 81 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3748 | 13 | 1 | tryEngine |
| ansNos | 1792 | 10 | 1 | setAnsNos |
| PRO | 1332 | 6 | 1 | proChanged |
| dualKeys | 2453 | 6 | 1 | applyDualKeys |
| keysFolded | 2497 | 6 | 1 | foldKeys |
| rpnKeys | 2408 | 5 | 1 | buildKeypad |
| histTouching | 1976 | 4 | 1 | histTouchEnd |
| digitsSeen | 29506 | 4 | 1 | digitsMark |
| histReveal | 1966 | 3 | 1 | revealHistLine |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37501 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1961 | 2 | 1 | showPreview |
| progEl | 2625 | 2 | 1 | progBand |
| rpnEl | 2825 | 2 | 1 | rpnPaint |
| previewTimer | 3748 | 2 | 1 | exprChanged |
| busyTimer | 5933 | 2 | 1 | commitWork |
| flashTimer | 6304 | 2 | 1 | flashRecorded |
| iRad | 16257 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1333 | 8 | — | 0060-pro.js |
| proOffered | 1341 | 1 | — | 0060-pro.js |
| hasPro | 1342 | 1 | — | 0060-pro.js |
| proGate | 1413 | 6 | — | 0060-pro.js |
| maxPrecision | 1419 | 1 | — | 0060-pro.js |
| try3dLeft | 1429 | 4 | — | 0060-pro.js |
| can3d | 1433 | 1 | — | 0060-pro.js |
| may3d | 1435 | 1 | — | 0060-pro.js |
| open3dOk | 1437 | 6 | — | 0060-pro.js |
| startTry3d | 1443 | 6 | — | 0060-pro.js |
| endTry3d | 1450 | 7 | — | 0060-pro.js |
| showTry3d | 1457 | 1 | — | 0060-pro.js |
| trycadLeft | 1462 | 1 | — | 0060-pro.js |
| trycadMark | 1466 | 1 | — | 0060-pro.js |
| trycadWasOn | 1467 | 1 | — | 0060-pro.js |
| cadOk | 1468 | 12 | — | 0060-pro.js |
| endTrycad | 1480 | 6 | — | 0060-pro.js |
| left3d | 1488 | 6 | — | 0060-pro.js |
| reviewApi | 1518 | 4 | — | 0060-pro.js |
| reviewRec | 1522 | 1 | — | 0060-pro.js |
| installTime | 1530 | 6 | — | 0060-pro.js |
| reviewWhy | 1537 | 22 | — | 0060-pro.js |
| reviewMoment | 1560 | 6 | — | 0060-pro.js |
| askReview | 1566 | 6 | — | 0060-pro.js |
| reviewNote | 1572 | 1 | — | 0060-pro.js |
| noteUse | 1578 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1583 | 9 | — | 0060-pro.js |
| reviewDone | 1593 | 7 | — | 0060-pro.js |
| decimalsOnly | 1607 | 1 | — | 0060-pro.js |
| withFraction | 1609 | 1 | — | 0060-pro.js |
| optsFor | 1610 | 4 | — | 0060-pro.js |
| addNotes | 1617 | 4 | — | 0060-pro.js |
| exactBeside | 1624 | 4 | — | 0060-pro.js |
| plainerForms | 1628 | 19 | — | 0060-pro.js |
| engineOpts | 1647 | 7 | — | 0060-pro.js |
| timeLimit | 1679 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1697 | 14 | — | 0070-history.js |
| histLineCheck | 1739 | 16 | — | 0070-history.js |
| validAnsNo | 1755 | 1 | — | 0070-history.js |
| histNoOf | 1773 | 1 | — | 0070-history.js |
| numberLines | 1776 | 6 | histNo | 0070-history.js |
| ansSkip | 1791 | 1 | — | 0070-history.js |
| setAnsNos | 1800 | 4 | ansNos | 0070-history.js |
| ansOf | 1806 | 13 | — | 0070-history.js |
| ansFollowHistory | 1821 | 9 | — | 0070-history.js |
| ansOfNow | 1831 | 7 | — | 0070-history.js |
| keepAsAns | 1840 | 15 | — | 0070-history.js |
| ansAgain | 1855 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1878 | 6 | — | 0070-history.js |
| ansNowAt | 1885 | 6 | — | 0070-history.js |
| toAsk | 1906 | 1 | — | 0070-history.js |
| askUses | 1907 | 16 | — | 0070-history.js |
| saveHistoryNow | 1924 | 1 | — | 0070-history.js |
| trimHistory | 1927 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1987 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1993 | 1 | — | 0080-elements-1.js |
| histUser | 1994 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1995 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2021 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2036 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2047 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2069 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2075 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2094 | 1 | — | 0080-elements-1.js |
| pinchApply | 2097 | 9 | — | 0080-elements-1.js |
| freezeLong | 2110 | 9 | — | 0080-elements-1.js |
| thawLong | 2119 | 1 | — | 0080-elements-1.js |
| bindPinch | 2120 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2230 | 1 | — | 0080-elements-1.js |
| makeKey | 2269 | 46 | — | 0080-elements-1.js |
| bindPress | 2318 | 25 | — | 0080-elements-1.js |
| openVarPop | 2346 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFields | 2392 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2409 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2455 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2478 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2479 | 12 | — | 0080-elements-1.js |
| foldKeys | 2498 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2514 | 35 | — | 0080-elements-1.js |
| setPage | 2549 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2562 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2575 | 9 | — | 0080-elements-1.js |
| progOn | 2595 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2596 | 4 | — | 0080-elements-1.js |
| progType | 2601 | 7 | — | 0080-elements-1.js |
| progInt | 2609 | 5 | — | 0080-elements-1.js |
| progParts | 2614 | 11 | — | 0080-elements-1.js |
| progBand | 2626 | 10 | progEl | 0080-elements-1.js |
| progSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnClean | 2652 | 10 | — | 0080-elements-1.js |
| rpnItem | 2663 | 8 | — | 0080-elements-1.js |
| rpnLine | 2672 | 1 | — | 0080-elements-1.js |
| rpnFill | 2674 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2681 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2688 | 1 | — | 0080-elements-1.js |
| rpnSave | 2690 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2691 | 1 | — | 0080-elements-1.js |
| rpnKey | 2695 | 7 | — | 0080-elements-1.js |
| rpnArg | 2705 | 14 | — | 0080-elements-1.js |
| rpnWork | 2722 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2732 | 1 | — | 0080-elements-1.js |
| rpnTake | 2733 | 16 | — | 0080-elements-1.js |
| rpnOp | 2749 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2774 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2785 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2796 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2802 | 7 | — | 0080-elements-1.js |
| rpnShown | 2813 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2826 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2855 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2858 | 6 | — | 0080-elements-1.js |
| progRefresh | 2865 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2870 | 37 | — | 0080-elements-1.js |
| offerUndo | 2916 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2921 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2939 | 6 | — | 0080-elements-1.js |
| nfOpts | 2949 | 1 | — | 0080-elements-1.js |
| tgt | 2953 | 1 | — | 0080-elements-1.js |
| boxed | 2953 | 1 | — | 0080-elements-1.js |
| targetChanged | 2956 | 1 | — | 0080-elements-1.js |
| boxSelected | 2958 | 1 | — | 0080-elements-1.js |
| stepOver | 2960 | 1 | — | 0080-elements-1.js |
| insert | 2961 | 34 | — | 0080-elements-1.js |
| naturalKey | 3000 | 17 | — | 0080-elements-1.js |
| naturalMove | 3019 | 11 | — | 0080-elements-1.js |
| mlOn | 3038 | 1 | — | 0080-elements-1.js |
| mlSetup | 3049 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3080 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3082 | 1 | — | 0080-elements-1.js |
| mlFromField | 3086 | 22 | — | 0080-elements-1.js |
| mlPlain | 3108 | 5 | — | 0080-elements-1.js |
| mlChanged | 3115 | 9 | — | 0080-elements-1.js |
| mlText | 3124 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3125 | 2 | — | 0080-elements-1.js |
| mlWords | 3128 | 5 | — | 0080-elements-1.js |
| mlInsert | 3134 | 14 | — | 0080-elements-1.js |
| mlAction | 3149 | 8 | — | 0080-elements-1.js |
| action | 3157 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3247 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3366 | 14 | — | 0080-elements-1.js |
| autosize | 3380 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3402 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3409 | 15 | — | 0080-elements-1.js |
| revealX | 3424 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3447 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3482 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3483 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3519 | 1 | — | 0086-key-modes.js |
| kmParen | 3521 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3527 | 5 | — | 0086-key-modes.js |
| kmBuild | 3532 | 12 | — | 0086-key-modes.js |
| firstModes | 3553 | 5 | — | 0086-key-modes.js |
| kmTitle | 3566 | 1 | — | 0086-key-modes.js |
| kmChoose | 3567 | 5 | — | 0086-key-modes.js |
| kmSet | 3572 | 4 | — | 0086-key-modes.js |
| kmSync | 3577 | 23 | — | 0086-key-modes.js |
| kmLeave | 3601 | 1 | — | 0086-key-modes.js |
| focusExpr | 3602 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3616 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3636 | 9 | — | 0090-elements-2.js |
| givenRead | 3652 | 61 | — | 0090-elements-2.js |
| stopped | 3714 | 1 | — | 0090-elements-2.js |
| partOnly | 3716 | 14 | — | 0090-elements-2.js |
| leftOver | 3731 | 4 | — | 0090-elements-2.js |
| normalizeField | 3738 | 7 | — | 0090-elements-2.js |
| draftNow | 3750 | 1 | — | 0090-elements-2.js |
| noteField | 3755 | 9 | — | 0090-elements-2.js |
| stepField | 3764 | 13 | — | 0090-elements-2.js |
| syncTyping | 3816 | 1 | — | 0090-elements-2.js |
| widthsNow | 3821 | 1 | — | 0090-elements-2.js |
| exprChanged | 3824 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3848 | 1 | — | 0090-elements-2.js |
| asRead | 3849 | 1 | — | 0090-elements-2.js |
| treeProblem | 3857 | 28 | — | 0090-elements-2.js |
| isOpen | 3886 | 1 | — | 0090-elements-2.js |
| updateMathView | 3890 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3923 | 9 | — | 0090-elements-2.js |
| mathMarks | 3935 | 9 | — | 0090-elements-2.js |
| naturalSource | 3950 | 8 | — | 0090-elements-2.js |
| revealAt | 3958 | 10 | — | 0090-elements-2.js |
| revealIn | 3969 | 5 | — | 0090-elements-2.js |
| inputNotes | 4020 | 72 | — | 0090-elements-2.js |
| withNotes | 4094 | 10 | — | 0090-elements-2.js |
| previewFor | 4106 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4131 | 9 | — | 0090-elements-2.js |
| previewRefs | 4143 | 9 | — | 0090-elements-2.js |
| stopPreview | 4154 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4155 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4194 | 17 | — | 0090-elements-2.js |
| resultOf | 4213 | 1 | — | 0090-elements-2.js |
| shownText | 4214 | 6 | — | 0090-elements-2.js |
| displayResult | 4220 | 7 | — | 0090-elements-2.js |
| typedAgain | 4231 | 5 | — | 0090-elements-2.js |
| copyResultText | 4236 | 5 | — | 0090-elements-2.js |
| latexOf | 4244 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4278 | 20 | — | 0090-elements-2.js |
| ungroupText | 4300 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4306 | 4 | — | 0090-elements-2.js |
| resultText | 4310 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4321 | 40 | — | 0090-elements-2.js |
| supText | 4374 | 1 | — | 0090-elements-2.js |
| topApprox | 4376 | 13 | — | 0090-elements-2.js |
| answerWords | 4392 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4400 | 1 | — | 0090-elements-2.js |
| solved | 4401 | 1 | — | 0090-elements-2.js |
| resultLines | 4410 | 7 | — | 0090-elements-2.js |
| hasUnits | 4418 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4426 | 7 | — | 0090-elements-2.js |
| numberNodes | 4436 | 41 | — | 0090-elements-2.js |
| plainInto | 4478 | 14 | — | 0090-elements-2.js |
| groupText | 4498 | 14 | — | 0090-elements-2.js |
| mathWords | 4516 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4580 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4611 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4648 | 13 | — | 0090-elements-2.js |
| showResult | 4662 | 9 | — | 0090-elements-2.js |
| nearFit | 4671 | 12 | — | 0090-elements-2.js |
| showOnly | 4683 | 20 | — | 0090-elements-2.js |
| showReply | 4703 | 1 | — | 0090-elements-2.js |
| fitLines | 4706 | 37 | — | 0090-elements-2.js |
| isMathWord | 4746 | 1 | — | 0090-elements-2.js |
| mathResult | 4749 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4964 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4965 | 6 | — | 0090-elements-2.js |
| argName | 5051 | 8 | — | 0090-elements-2.js |
| argNames | 5059 | 1 | — | 0090-elements-2.js |
| kindText | 5060 | 7 | — | 0090-elements-2.js |
| localMessage | 5069 | 16 | — | 0090-elements-2.js |
| sayable | 5093 | 1 | — | 0090-elements-2.js |
| POLE | 5094 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5095 | 1 | — | 0090-elements-2.js |
| typedCall | 5097 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5101 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5112 | 1 | — | 0100-giac-1.js |
| casKind | 5116 | 4 | — | 0100-giac-1.js |
| lateReply | 5120 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5122 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5135 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5136 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5146 | 7 | — | 0100-giac-1.js |
| casHint | 5154 | 13 | — | 0100-giac-1.js |
| casLoad | 5170 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5174 | 9 | — | 0100-giac-1.js |
| casFailText | 5185 | 1 | — | 0100-giac-1.js |
| casPlain | 5192 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5193 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5198 | 6 | — | 0100-giac-1.js |
| casChecks | 5207 | 1 | — | 0100-giac-1.js |
| casSame | 5208 | 1 | — | 0100-giac-1.js |
| casClose | 5208 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5209 | 1 | — | 0100-giac-1.js |
| casCheck | 5209 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5216 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5246 | 21 | — | 0100-giac-1.js |
| casAngled | 5272 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5278 | 16 | — | 0100-giac-1.js |
| casSigned | 5297 | 9 | — | 0100-giac-1.js |
| casTry | 5307 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5455 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5478 | 65 | — | 0100-giac-1.js |
| whyNone | 5544 | 6 | — | 0100-giac-1.js |
| topArgs | 5551 | 10 | — | 0100-giac-1.js |
| orderNote | 5563 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5566 | 1 | — | 0100-giac-1.js |
| engineForm | 5567 | 1 | — | 0100-giac-1.js |
| exactAgain | 5578 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5589 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5627 | 15 | — | 0100-giac-1.js |
| quantityName | 5642 | 1 | — | 0100-giac-1.js |
| dimText | 5644 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5656 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5666 | 11 | — | 0100-giac-1.js |
| targetOf | 5678 | 19 | — | 0100-giac-1.js |
| dimSum | 5698 | 1 | — | 0100-giac-1.js |
| powersOf | 5699 | 1 | — | 0100-giac-1.js |
| sourceOf | 5701 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5720 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5721 | 1 | — | 0100-giac-1.js |
| otherKind | 5722 | 1 | — | 0100-giac-1.js |
| nearKind | 5725 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5783 | 25 | — | 0100-giac-1.js |
| showPreview | 5816 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5828 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5829 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5830 | 39 | — | 0100-giac-1.js |
| inchHint | 5872 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5886 | 1 | — | 0100-giac-1.js |
| symbolNote | 5889 | 21 | — | 0100-giac-1.js |
| inNote | 5911 | 4 | — | 0100-giac-1.js |
| inchNote | 5915 | 10 | — | 0100-giac-1.js |
| cutMessage | 5926 | 6 | — | 0100-giac-1.js |
| STARTING | 5933 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5948 | 1 | — | 0100-giac-1.js |
| fieldStep | 5949 | 1 | — | 0100-giac-1.js |
| later | 5950 | 1 | — | 0100-giac-1.js |
| waits | 5951 | 1 | — | 0100-giac-1.js |
| commit | 5972 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5991 | 5 | — | 0100-giac-1.js |
| unanswered | 5998 | 7 | — | 0100-giac-1.js |
| exactCame | 6008 | 3 | — | 0100-giac-1.js |
| commitWork | 6011 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6296 | 1 | — | 0100-giac-1.js |
| keptStale | 6297 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6301 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6305 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6316 | 11 | — | 0100-giac-1.js |
| keepLine | 6327 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6368 | 20 | — | 0100-giac-1.js |
| releaseKept | 6390 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6422 | 1 | — | 0100-giac-1.js |
| keptCut | 6429 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6480 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6505 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6538 | 16 | — | 0100-giac-1.js |
| definitionKept | 6556 | 23 | — | 0100-giac-1.js |
| definitionMade | 6579 | 11 | — | 0100-giac-1.js |
| setInput | 6590 | 12 | — | 0100-giac-1.js |
| hasAns | 6608 | 1 | — | 0110-giac-2.js |
| ansResolved | 6609 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6630 | 7 | — | 0110-giac-2.js |
| announce | 6662 | 7 | — | 0110-giac-2.js |
| formBoxes | 6695 | 1 | — | 0110-giac-2.js |
| cfRow | 6697 | 1 | — | 0110-giac-2.js |
| cfCol | 6698 | 1 | — | 0110-giac-2.js |
| cfOp | 6699 | 1 | — | 0110-giac-2.js |
| cfBig | 6700 | 1 | — | 0110-giac-2.js |
| cfT | 6701 | 1 | — | 0110-giac-2.js |
| cfLbl | 6702 | 1 | — | 0110-giac-2.js |
| textWidth | 6802 | 1 | — | 0110-giac-2.js |
| cfTeX | 6804 | 1 | — | 0110-giac-2.js |
| renderTeX | 6805 | 4 | — | 0110-giac-2.js |
| scanBox | 6813 | 11 | — | 0110-giac-2.js |
| boxText | 6825 | 5 | — | 0110-giac-2.js |
| asUnknown | 6833 | 5 | — | 0110-giac-2.js |
| formUnknown | 6841 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6843 | 9 | — | 0110-giac-2.js |
| formVar | 6853 | 5 | — | 0110-giac-2.js |
| formValue | 6858 | 10 | — | 0110-giac-2.js |
| eqNames | 6869 | 4 | — | 0110-giac-2.js |
| countEq | 6873 | 1 | — | 0110-giac-2.js |
| formProblems | 6875 | 36 | — | 0110-giac-2.js |
| formMissing | 6912 | 9 | — | 0110-giac-2.js |
| openForm | 6922 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7045 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7107 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7131 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7181 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7185 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7220 | 7 | — | 0110-giac-2.js |
| showCellPos | 7227 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7232 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7261 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7271 | 1 | — | 0110-giac-2.js |
| buildEquations | 7272 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7306 | 2 | — | 0110-giac-2.js |
| removeEquation | 7308 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7319 | 6 | — | 0110-giac-2.js |
| eqSide | 7326 | 5 | — | 0110-giac-2.js |
| solveExpr | 7331 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7345 | 4 | — | 0110-giac-2.js |
| closeForm | 7349 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7361 | 4 | — | 0110-giac-2.js |
| focusBox | 7368 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7377 | 11 | — | 0110-giac-2.js |
| formEnter | 7391 | 17 | — | 0110-giac-2.js |
| formChanged | 7408 | 68 | — | 0110-giac-2.js |
| revealResult | 7480 | 14 | — | 0110-giac-2.js |
| formInsert | 7495 | 17 | — | 0110-giac-2.js |
| formCalculate | 7512 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7545 | 8 | — | 0110-giac-2.js |
| formRestore | 7553 | 8 | — | 0110-giac-2.js |
| formRemember | 7562 | 19 | — | 0110-giac-2.js |
| keepDraft | 7584 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7589 | 5 | — | 0110-giac-2.js |
| formStep | 7595 | 14 | — | 0110-giac-2.js |
| formClear | 7609 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7620 | 23 | — | 0110-giac-2.js |
| matrixCells | 7644 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7654 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7667 | 8 | — | 0110-giac-2.js |
| tableIn | 7684 | 18 | — | 0110-giac-2.js |
| splitRow | 7702 | 1 | — | 0110-giac-2.js |
| pasteValue | 7718 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7726 | 10 | — | 0110-giac-2.js |
| pastedValues | 7737 | 7 | — | 0110-giac-2.js |
| pastedCells | 7745 | 8 | — | 0110-giac-2.js |
| pasteText | 7755 | 6 | — | 0110-giac-2.js |
| clipApi | 7764 | 1 | — | 0110-giac-2.js |
| clipShow | 7767 | 4 | — | 0110-giac-2.js |
| clipLook | 7771 | 8 | — | 0110-giac-2.js |
| clipPaste | 7779 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7792 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7861 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7870 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7899 | 27 | — | 0110-giac-2.js |
| parseBlock | 7927 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7941 | 21 | — | 0110-giac-2.js |
| formPaste | 7962 | 28 | — | 0110-giac-2.js |
| splitTop | 7992 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8003 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8046 | 9 | — | 0110-giac-2.js |
| hasX | 8061 | 1 | — | 0110-giac-2.js |
| r6 | 8062 | 1 | — | 0110-giac-2.js |
| eqVars | 8063 | 4 | — | 0110-giac-2.js |
| formGraphable | 8067 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8087 | 12 | — | 0110-giac-2.js |
| around | 8099 | 1 | — | 0110-giac-2.js |
| pairText | 8101 | 1 | — | 0110-giac-2.js |
| formGraph | 8102 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8186 | 11 | — | 0120-giac-3.js |
| plotSystem | 8198 | 15 | — | 0120-giac-3.js |
| matrixRows | 8224 | 15 | — | 0120-giac-3.js |
| graphRoute | 8239 | 39 | — | 0120-giac-3.js |
| graphOf | 8278 | 23 | — | 0120-giac-3.js |
| graphLabel | 8302 | 2 | — | 0120-giac-3.js |
| plottable | 8309 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8318 | 1 | — | 0120-giac-3.js |
| beforeClose | 8320 | 4 | — | 0120-giac-3.js |
| selectBox | 8326 | 17 | — | 0120-giac-3.js |
| firstPart | 8345 | 1 | — | 0120-giac-3.js |
| referenceParts | 8359 | 1 | — | 0120-giac-3.js |
| referenceText | 8360 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8361 | 1 | — | 0120-giac-3.js |
| lineRefs | 8363 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8364 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8391 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8413 | 1 | — | 0120-giac-3.js |
| asValue | 8416 | 1 | — | 0120-giac-3.js |
| refsPut | 8418 | 23 | — | 0120-giac-3.js |
| putAns | 8447 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8458 | 1 | — | 0120-giac-3.js |
| isOwnName | 8469 | 1 | — | 0120-giac-3.js |
| ansApart | 8470 | 1 | — | 0120-giac-3.js |
| ansFixed | 8471 | 12 | — | 0120-giac-3.js |
| ansNot | 8483 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8497 | 1 | — | 0120-giac-3.js |
| hasConstant | 8530 | 4 | — | 0120-giac-3.js |
| rowValue | 8535 | 9 | — | 0120-giac-3.js |
| wrapValue | 8549 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8552 | 7 | — | 0120-giac-3.js |
| roundHowText | 8560 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8566 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8572 | 1 | — | 0120-giac-3.js |
| sureZeros | 8577 | 6 | — | 0120-giac-3.js |
| endsOf | 8584 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8588 | 1 | — | 0120-giac-3.js |
| farFrom | 8590 | 8 | — | 0120-giac-3.js |
| halfUlp | 8599 | 1 | — | 0120-giac-3.js |
| keptValue | 8607 | 11 | — | 0120-giac-3.js |
| applyUnc | 8620 | 1 | — | 0120-giac-3.js |
| settlePM | 8625 | 1 | — | 0120-giac-3.js |
| settleUnc | 8630 | 24 | — | 0120-giac-3.js |
| pmRight | 8671 | 1 | — | 0120-giac-3.js |
| lossKind | 8672 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8687 | 1 | — | 0120-giac-3.js |
| lossFound | 8691 | 18 | — | 0120-giac-3.js |
| settleLoss | 8711 | 35 | — | 0120-giac-3.js |
| lossPreview | 8748 | 6 | — | 0120-giac-3.js |
| decParts | 8756 | 1 | — | 0120-giac-3.js |
| sigDigits | 8758 | 1 | — | 0120-giac-3.js |
| roundSig | 8760 | 1 | — | 0120-giac-3.js |
| decAgree | 8762 | 1 | — | 0120-giac-3.js |
| curPrecision | 8764 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8768 | 1 | — | 0120-giac-3.js |
| ansBack | 8784 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8801 | 1 | — | 0120-giac-3.js |
| bigGet | 8807 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8810 | 1 | — | 0120-giac-3.js |
| bigTried | 8811 | 1 | — | 0120-giac-3.js |
| hpGet | 8812 | 1 | — | 0120-giac-3.js |
| selUnc | 8816 | 5 | — | 0120-giac-3.js |
| lineUsable | 8822 | 1 | — | 0120-giac-3.js |
| refApprox | 8824 | 7 | — | 0120-giac-3.js |
| refineRefs | 8835 | 36 | — | 0120-giac-3.js |
| askExact | 8881 | 8 | — | 0120-giac-3.js |
| askValue | 8889 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8905 | 23 | — | 0120-giac-3.js |
| knowSure | 8930 | 26 | — | 0120-giac-3.js |
| sureRefs | 8957 | 6 | — | 0120-giac-3.js |
| lineAgain | 8968 | 1 | — | 0120-giac-3.js |
| ungrouped | 8969 | 1 | — | 0120-giac-3.js |
| bigExact | 8970 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9011 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9023 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9029 | 4 | — | 0120-giac-3.js |
| insertResult | 9034 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9073 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9082 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9084 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9090 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9091 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9099 | 1 | — | 0120-giac-3.js |
| renderHistory | 9107 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9146 | 6 | — | 0120-giac-3.js |
| drawOlder | 9152 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9169 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9173 | 12 | — | 0120-giac-3.js |
| historyItem | 9186 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9250 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9276 | 16 | — | 0120-giac-3.js |
| oneItems | 9299 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9300 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9301 | 11 | — | 0120-giac-3.js |
| oneLines | 9312 | 14 | — | 0120-giac-3.js |
| edgeFade | 9328 | 6 | — | 0120-giac-3.js |
| fadeSel | 9338 | 1 | — | 0120-giac-3.js |
| fadesIn | 9339 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9352 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9365 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9396 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9448 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9449 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9457 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9492 | 1 | — | 0120-giac-3.js |
| historyMenu | 9493 | 93 | — | 0120-giac-3.js |
| functionOfX | 9588 | 8 | — | 0120-giac-3.js |
| outerParens | 9597 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9612 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9671 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9681 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9693 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9708 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9713 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9726 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9728 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9741 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9744 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9765 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9771 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9772 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9779 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9809 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9810 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9814 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9832 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9950 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9998 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10189 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10251 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10286 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10307 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11421 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11435 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11438 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11444 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11445 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11462 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11466 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11467 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11479 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11489 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11551 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11591 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11724 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11766 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11773 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11774 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11786 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11787 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11788 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11789 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11795 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11821 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11835 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11842 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11858 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11927 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11969 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11978 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11987 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11996 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12006 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12022 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12030 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12036 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12052 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12057 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12069 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12070 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12072 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12075 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12081 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12097 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12098 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12100 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12107 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12128 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12139 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12150 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12173 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12183 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12193 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12200 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12208 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12209 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12258 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12262 | 11 | — | 0150-a-line-of-the.js |
| recalcNamed | 12273 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12322 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12340 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12341 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12342 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12342 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12342 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12343 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12346 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12360 | 5 | — | 0150-a-line-of-the.js |
| namesBack | 12366 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12377 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12385 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12413 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12415 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12429 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12444 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12478 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12492 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12499 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12500 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12512 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12517 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12679 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12689 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12707 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12716 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12737 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12743 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12764 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12770 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12780 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12795 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12828 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12833 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12872 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12902 | 4 | — | 0150-a-line-of-the.js |
| layers | 12906 | 17 | — | 0150-a-line-of-the.js |
| panel | 12925 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12970 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13045 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13076 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13093 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13144 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13174 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13201 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13206 | 14 | — | 0160-examples.js |
| runStarter | 13220 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13230 | 1 | — | 0160-examples.js |
| useExample | 13372 | 4 | — | 0160-examples.js |
| openExamples | 13376 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13412 | 8 | — | 0170-catalogs.js |
| readCatalog | 13427 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13493 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13501 | 7 | — | 0170-catalogs.js |
| catName | 13549 | 1 | — | 0170-catalogs.js |
| openCatalog | 13719 | 67 | — | 0170-catalogs.js |
| localName | 13791 | 8 | — | 0170-catalogs.js |
| catalogRow | 13799 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13839 | 6 | — | 0170-catalogs.js |
| argSep | 13847 | 1 | — | 0170-catalogs.js |
| syntaxText | 13848 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13859 | 4 | — | 0170-catalogs.js |
| useItem | 13863 | 5 | — | 0170-catalogs.js |
| unitText | 13906 | 5 | — | 0170-catalogs.js |
| loadSugData | 13911 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13918 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13946 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13962 | 15 | — | 0170-catalogs.js |
| unitsIn | 13979 | 14 | — | 0170-catalogs.js |
| unitNote | 13993 | 1 | — | 0170-catalogs.js |
| conversionChips | 14033 | 13 | — | 0170-catalogs.js |
| nameChips | 14048 | 40 | — | 0170-catalogs.js |
| unitCategory | 14089 | 4 | — | 0170-catalogs.js |
| showSuggest | 14093 | 11 | — | 0170-catalogs.js |
| applySuggest | 14105 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14132 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14174 | 62 | — | 0170-catalogs.js |
| argContext | 14242 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14260 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14297 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14329 | 1 | — | 0180-plot.js |
| topParts | 14331 | 12 | — | 0180-plot.js |
| topEquals | 14344 | 9 | — | 0180-plot.js |
| polarText | 14354 | 1 | — | 0180-plot.js |
| lineItems | 14356 | 28 | — | 0180-plot.js |
| equal2dKey | 14388 | 1 | — | 0180-plot.js |
| equal2dFor | 14389 | 9 | — | 0180-plot.js |
| plotItems | 14398 | 7 | — | 0180-plot.js |
| itemDefines | 14408 | 1 | — | 0180-plot.js |
| boxKind | 14423 | 1 | — | 0180-plot.js |
| tRange | 14425 | 1 | — | 0180-plot.js |
| sampleCurve | 14427 | 28 | — | 0180-plot.js |
| marchCells | 14457 | 48 | — | 0180-plot.js |
| gridAxis | 14505 | 1 | — | 0180-plot.js |
| computeImplicit | 14507 | 50 | — | 0180-plot.js |
| implicitWindow | 14558 | 8 | — | 0180-plot.js |
| shownExpr | 14569 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14581 | 1 | — | 0190-sliders.js |
| fkLetters | 14584 | 4 | — | 0190-sliders.js |
| sliderLetters | 14588 | 10 | — | 0190-sliders.js |
| withSliders | 14599 | 4 | — | 0190-sliders.js |
| sliderOf | 14606 | 9 | — | 0190-sliders.js |
| sliderSet | 14615 | 5 | — | 0190-sliders.js |
| sliderValues | 14620 | 5 | — | 0190-sliders.js |
| sliderShown | 14625 | 1 | — | 0190-sliders.js |
| sliderBox | 14628 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14756 | 22 | — | 0190-sliders.js |
| sliderGif | 14780 | 39 | — | 0190-sliders.js |
| frameWithBand | 14820 | 12 | — | 0190-sliders.js |
| closedCurve | 14834 | 6 | — | 0190-sliders.js |
| selfCrossings | 14846 | 35 | — | 0190-sliders.js |
| crossesItself | 14881 | 40 | — | 0190-sliders.js |
| polarCover | 14930 | 42 | — | 0190-sliders.js |
| overlapShare | 14972 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15012 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15043 | 1 | — | 0190-sliders.js |
| curveValue | 15044 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15065 | 23 | — | 0190-sliders.js |
| computeCurves | 15088 | 12 | — | 0190-sliders.js |
| curvesBox | 15101 | 8 | — | 0190-sliders.js |
| drawCurves | 15109 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15129 | 10 | — | 0190-sliders.js |
| openPlot | 15139 | 213 | — | 0190-sliders.js |
| openPlotWith | 15360 | 30 | — | 0190-sliders.js |
| askEngine | 15395 | 4 | — | 0190-sliders.js |
| askNumber | 15404 | 4 | — | 0190-sliders.js |
| askText | 15410 | 1 | — | 0190-sliders.js |
| withoutC | 15414 | 8 | — | 0190-sliders.js |
| applyPending | 15423 | 45 | — | 0190-sliders.js |
| compute | 15468 | 98 | — | 0190-sliders.js |
| autoView | 15566 | 50 | — | 0190-sliders.js |
| ctlRoom | 15617 | 4 | — | 0190-sliders.js |
| withoutRoom | 15622 | 5 | — | 0190-sliders.js |
| gifRoom | 15628 | 5 | — | 0190-sliders.js |
| niceStep | 15633 | 6 | — | 0190-sliders.js |
| fmt | 15640 | 7 | — | 0190-sliders.js |
| gridValues | 15649 | 8 | — | 0190-sliders.js |
| viewOk | 15658 | 4 | — | 0190-sliders.js |
| draw | 15662 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15773 | 27 | — | 0190-sliders.js |
| shortValue | 15802 | 10 | — | 0190-sliders.js |
| zoom | 15812 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15843 | 134 | — | 0190-sliders.js |
| showPoint | 15977 | 22 | — | 0190-sliders.js |
| setItems | 16000 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16032 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16080 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16081 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16086 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16105 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16109 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16110 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16125 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16154 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16168 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16193 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16260 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16263 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16267 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16279 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16293 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16299 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16308 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16334 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16352 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16376 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16388 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16400 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16402 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16410 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16430 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16453 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16463 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16477 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16505 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16511 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16533 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16535 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16555 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16578 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16584 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16591 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16613 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16644 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16650 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16660 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16692 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16712 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16714 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16724 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16742 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16750 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16757 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16774 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16786 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16799 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16801 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16806 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16812 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16813 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16815 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16816 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16823 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16833 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16841 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16893 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16914 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16919 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16927 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16942 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16974 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17043 | 65 | — | 0230-area.js |
| syncAreaBox | 17109 | 8 | — | 0230-area.js |
| setAreaOpen | 17119 | 11 | — | 0230-area.js |
| revToggled | 17132 | 11 | — | 0230-area.js |
| revFailed | 17151 | 6 | — | 0230-area.js |
| revLit | 17157 | 1 | — | 0230-area.js |
| revTo3d | 17158 | 25 | — | 0230-area.js |
| revHint | 17185 | 13 | — | 0230-area.js |
| revReady | 17200 | 7 | — | 0230-area.js |
| buildShapes | 17211 | 27 | — | 0230-area.js |
| buildShapes2d | 17238 | 1 | — | 0230-area.js |
| drawShape2d | 17241 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17253 | 23 | — | 0230-area.js |
| areaG | 17276 | 1 | — | 0230-area.js |
| areaTyped | 17280 | 1 | — | 0230-area.js |
| areaPairChanged | 17281 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17353 | 16 | — | 0230-area.js |
| findCrossings | 17373 | 44 | — | 0230-area.js |
| crossingsOver | 17420 | 12 | — | 0230-area.js |
| short | 17433 | 1 | — | 0230-area.js |
| splitRoots | 17435 | 8 | — | 0230-area.js |
| computeArea | 17446 | 12 | — | 0230-area.js |
| areaNotDrawn | 17459 | 10 | — | 0230-area.js |
| areaKey | 17470 | 4 | — | 0230-area.js |
| showAreaMode | 17474 | 7 | — | 0230-area.js |
| setAreaMode | 17481 | 11 | — | 0230-area.js |
| revealArea | 17493 | 9 | — | 0230-area.js |
| computeAreaOnly | 17503 | 95 | — | 0230-area.js |
| seriesY | 17600 | 11 | — | 0230-area.js |
| drawArea | 17611 | 88 | — | 0230-area.js |
| fmtK | 17700 | 5 | — | 0230-area.js |
| revState | 17706 | 4 | — | 0230-area.js |
| revUndoable | 17710 | 12 | — | 0230-area.js |
| revRestore | 17722 | 7 | — | 0230-area.js |
| revOpen | 17730 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17749 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17750 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17752 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17757 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17769 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17772 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17785 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17800 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17849 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17856 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17863 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17874 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17897 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17918 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17932 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17942 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17946 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18001 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18003 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18149 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18176 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18267 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18413 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18445 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18458 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18474 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18475 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18477 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18489 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18502 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18509 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18513 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18524 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18730 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18747 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18913 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18931 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18934 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18958 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18978 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18985 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19010 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19023 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19089 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19202 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19237 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19250 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19280 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19302 | 1 | — | 0260-volume.js |
| shapeTo3d | 19304 | 7 | — | 0260-volume.js |
| buildVolume3d | 19311 | 146 | — | 0260-volume.js |
| volumeAuto | 19459 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19471 | 7 | — | 0260-volume.js |
| drawSphere | 19480 | 26 | — | 0260-volume.js |
| clearVolume | 19507 | 8 | — | 0260-volume.js |
| setVolumeShade | 19517 | 15 | — | 0260-volume.js |
| solidNow | 19540 | 7 | — | 0260-volume.js |
| showSolidValues | 19547 | 17 | — | 0260-volume.js |
| solidRefresh | 19565 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19570 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19577 | 30 | — | 0260-volume.js |
| volumeSetup | 19608 | 10 | — | 0260-volume.js |
| realRegion | 19628 | 10 | — | 0260-volume.js |
| findRealRegion | 19638 | 58 | — | 0260-volume.js |
| signChanges | 19697 | 9 | — | 0260-volume.js |
| polar | 19706 | 1 | — | 0260-volume.js |
| regionExpr | 19709 | 6 | — | 0260-volume.js |
| regionNumeric | 19717 | 10 | — | 0260-volume.js |
| regionDigits | 19728 | 1 | — | 0260-volume.js |
| regionExact | 19734 | 1 | — | 0260-volume.js |
| regionIntegral | 19737 | 8 | — | 0260-volume.js |
| aboutValue | 19746 | 1 | — | 0260-volume.js |
| computeVolume | 19749 | 32 | — | 0260-volume.js |
| encOffer | 19784 | 9 | — | 0260-volume.js |
| computeSurface | 19795 | 71 | — | 0260-volume.js |
| encD | 19889 | 1 | — | 0260-volume.js |
| encGrid | 19891 | 5 | — | 0260-volume.js |
| encParts | 19897 | 22 | — | 0260-volume.js |
| encEdge | 19921 | 14 | — | 0260-volume.js |
| nearSimples | 19936 | 12 | — | 0260-volume.js |
| nearSimple | 19948 | 1 | — | 0260-volume.js |
| shiftSq | 19950 | 1 | — | 0260-volume.js |
| encValues | 19952 | 1 | — | 0260-volume.js |
| encRound | 19954 | 39 | — | 0260-volume.js |
| encRect | 19995 | 33 | — | 0260-volume.js |
| encSum | 20030 | 28 | — | 0260-volume.js |
| encNumeric | 20060 | 6 | — | 0260-volume.js |
| encText | 20067 | 12 | — | 0260-volume.js |
| encExpr | 20081 | 13 | — | 0260-volume.js |
| encIntegral | 20096 | 20 | — | 0260-volume.js |
| encRegion | 20119 | 34 | — | 0260-volume.js |
| computeEnclosed | 20154 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20244 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20245 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20258 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20270 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20291 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20293 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20393 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20466 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20483 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20483 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20485 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20493 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20508 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20516 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20522 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20557 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20567 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20579 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20663 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20669 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20678 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20757 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20759 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20768 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20793 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20824 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20890 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20910 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20923 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20935 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21002 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21003 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21004 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21041 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21055 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21056 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21062 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21086 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21095 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21130 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21137 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21140 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21147 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21165 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21172 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21200 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21206 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21207 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21397 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21410 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21460 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21468 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21484 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21518 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21536 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21537 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21544 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21550 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21562 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21567 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21582 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21601 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21622 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21672 | 10 | — | 0290-3d-plot-1.js |
| labText | 21683 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21686 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21687 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21698 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21713 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21718 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21737 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21752 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21781 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21783 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21785 | 1 | — | 0290-3d-plot-1.js |
| digits | 21787 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21797 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21801 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21808 | 29 | — | 0290-3d-plot-1.js |
| digText | 21838 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21847 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21849 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21851 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21855 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21867 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21947 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21956 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21972 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21979 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22152 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22179 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22208 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22229 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22241 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22254 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22267 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22325 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22328 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22357 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22435 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22466 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22507 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22552 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22559 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22565 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22574 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22579 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22585 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22586 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22587 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22591 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22592 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22593 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22601 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22653 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22677 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22734 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22764 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22797 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22821 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22828 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22887 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22894 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23105 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23124 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23167 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23170 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23171 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23173 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23177 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23183 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23298 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23347 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23367 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23502 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23515 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23572 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23693 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23858 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23901 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24102 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24123 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24125 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24136 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24155 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24186 | 1 | — | 0310-3d-plot-3.js |
| pp | 24188 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24191 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24198 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24208 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24215 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24253 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24293 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24301 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24308 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24338 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24340 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24347 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24364 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24378 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24453 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24568 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24638 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24667 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24720 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24745 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24804 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24816 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25068 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25072 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25859 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25872 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25893 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25924 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26144 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26145 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26147 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26156 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26157 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26159 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26163 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26169 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26180 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26181 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26194 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26227 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26241 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26261 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26284 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26308 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26328 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26345 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26350 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26356 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26370 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26371 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26388 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26414 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26428 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26452 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26465 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26492 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27036 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27042 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27046 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27047 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27048 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27054 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27073 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27131 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27135 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27141 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27149 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27162 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27367 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27424 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27427 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27430 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27431 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27432 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27458 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27465 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27477 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27486 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27506 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27529 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27535 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27539 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27558 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27596 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27640 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27674 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27676 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27677 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27683 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27685 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27697 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27710 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27722 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27733 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27752 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27765 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27787 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27794 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27806 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27811 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27856 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27884 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27899 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27947 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28195 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28220 | 14 | — | 0380-user-definitions.js |
| noteNames | 28235 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28254 | 8 | — | 0380-user-definitions.js |
| noArgument | 28263 | 1 | — | 0380-user-definitions.js |
| savedForm | 28265 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28270 | 30 | — | 0380-user-definitions.js |
| renameDef | 28304 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28315 | 5 | — | 0380-user-definitions.js |
| defsNow | 28363 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28369 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28385 | 1 | — | 0380-user-definitions.js |
| openDefs | 28386 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28541 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28549 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28568 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28596 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28606 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28607 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28616 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28627 | 10 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28639 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28643 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28687 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28708 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28720 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28733 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28746 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28747 | 28 | — | 0400-history-search-selection.js |
| selKey | 28780 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28781 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28805 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28830 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28838 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28867 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28874 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28888 | 15 | — | 0400-history-search-selection.js |
| selMore | 28903 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28976 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28981 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28993 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28994 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29010 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29019 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29049 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29063 | 7 | — | 0410-memory-keys.js |
| showMemory | 29070 | 12 | — | 0410-memory-keys.js |
| memOp | 29088 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29108 | 1 | — | 0410-memory-keys.js |
| memRecall | 29117 | 3 | — | 0410-memory-keys.js |
| memAdd | 29122 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29192 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29207 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29224 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29229 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29246 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29256 | 5 | — | 0420-what-is-new.js |
| CARDS | 29263 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29271 | 5 | — | 0420-what-is-new.js |
| closeNews | 29278 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29279 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29323 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29346 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29350 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29361 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29363 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29391 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29397 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29405 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29410 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29419 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29469 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29471 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29487 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29497 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29507 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29515 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29517 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29538 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29560 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29578 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29587 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29604 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29607 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29613 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29622 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29632 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29643 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29668 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29672 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29679 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29700 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29701 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29715 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29721 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29727 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29742 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29846 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29853 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29881 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29887 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29896 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29903 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29910 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29916 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29921 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29926 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29927 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29928 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29937 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29942 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29953 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29960 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29984 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29987 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 30004 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30035 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30045 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30050 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30053 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30056 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30060 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30071 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30090 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30312 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30329 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30331 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30339 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30343 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30350 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30359 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30366 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30373 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30396 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30397 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30401 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30413 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30427 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30489 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30522 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30609 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30626 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30631 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30637 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30675 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30677 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30679 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30682 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30689 | 1 | — | 0440-everyday-calculations.js |
| grown | 30692 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30694 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30774 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30776 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30816 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30823 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30826 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30830 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30832 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30835 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30841 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30842 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30845 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30847 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30860 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30864 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30865 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30869 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30928 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30938 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30948 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31046 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31120 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31169 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31246 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31290 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31300 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31360 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31367 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31369 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31389 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31390 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31393 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31396 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31397 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31443 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31458 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31462 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31468 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31474 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31521 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31537 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31539 | 5 | — | 0460-statistics-1.js |
| statNum | 31545 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31560 | 5 | — | 0460-statistics-1.js |
| statVal | 31569 | 4 | — | 0460-statistics-1.js |
| statPlain | 31581 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31592 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31604 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31616 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31629 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31636 | 4 | — | 0460-statistics-1.js |
| statMedian | 31646 | 1 | — | 0460-statistics-1.js |
| statSum | 31650 | 5 | — | 0460-statistics-1.js |
| statOne | 31656 | 17 | — | 0460-statistics-1.js |
| allSame | 31676 | 1 | — | 0460-statistics-1.js |
| statLine | 31679 | 17 | — | 0460-statistics-1.js |
| statR2 | 31698 | 10 | — | 0460-statistics-1.js |
| statModels | 31709 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31826 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31840 | 1 | — | 0460-statistics-1.js |
| notePut | 31841 | 1 | — | 0460-statistics-1.js |
| noteSum | 31842 | 1 | — | 0460-statistics-1.js |
| cellPut | 31845 | 1 | — | 0460-statistics-1.js |
| cellSum | 31846 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31847 | 21 | — | 0460-statistics-1.js |
| slipKey | 31896 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31898 | 155 | — | 0460-statistics-1.js |
| importDecode | 32070 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32088 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32109 | 7 | — | 0460-statistics-1.js |
| importParse | 32117 | 33 | — | 0460-statistics-1.js |
| importFailText | 32150 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32164 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32179 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32255 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32279 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32285 | 2 | — | 0460-statistics-1.js |
| noteWord | 32289 | 1 | — | 0460-statistics-1.js |
| noteUses | 32291 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32305 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33018 | 9 | — | 0470-statistics-2.js |
| DISTS | 33028 | 7 | — | 0470-statistics-2.js |
| distCheck | 33037 | 7 | — | 0470-statistics-2.js |
| distPdf | 33045 | 14 | — | 0470-statistics-2.js |
| distMoments | 33080 | 7 | — | 0470-statistics-2.js |
| distRange | 33087 | 8 | — | 0470-statistics-2.js |
| distExpr | 33101 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33116 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33136 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33179 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33207 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33223 | 8 | — | 0470-statistics-2.js |
| tickNum | 33231 | 1 | — | 0470-statistics-2.js |
| binStep | 33235 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33246 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33248 | 1 | — | 0470-statistics-2.js |
| statsNow | 33254 | 1 | — | 0470-statistics-2.js |
| statsWith | 33261 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33273 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33296 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33310 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34064 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34070 | 5 | — | 0470-statistics-2.js |
| unitKind | 34088 | 1 | — | 0470-statistics-2.js |
| convUnits | 34091 | 1 | — | 0470-statistics-2.js |
| unitShort | 34093 | 1 | — | 0470-statistics-2.js |
| unitName | 34095 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34097 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34098 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34100 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34102 | 4 | — | 0470-statistics-2.js |
| plainText | 34112 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34114 | 6 | — | 0470-statistics-2.js |
| currencySign | 34121 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34128 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34134 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34136 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34139 | 1 | — | 0470-statistics-2.js |
| unitParts | 34141 | 13 | — | 0470-statistics-2.js |
| unitWords | 34155 | 1 | — | 0470-statistics-2.js |
| unitFind | 34157 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34179 | 33 | — | 0470-statistics-2.js |
| openConverter | 34214 | 5 | — | 0470-statistics-2.js |
| convertPane | 34226 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34233 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34695 | 6 | — | 0480-tools-1.js |
| toolTexts | 34706 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34719 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34728 | 4 | — | 0480-tools-1.js |
| toolMoment | 34737 | 1 | — | 0480-tools-1.js |
| toolCopy | 34738 | 1 | — | 0480-tools-1.js |
| toolKeep | 34739 | 1 | — | 0480-tools-1.js |
| toolMemo | 34741 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34742 | 1 | — | 0480-tools-1.js |
| itApi | 34743 | 8 | — | 0480-tools-1.js |
| loadCAD | 34752 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34758 | 4 | — | 0480-tools-1.js |
| cadApi | 34762 | 12 | — | 0480-tools-1.js |
| openCAD | 34774 | 4 | — | 0480-tools-1.js |
| pickCad | 34780 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34805 | 8 | — | 0480-tools-1.js |
| cadArrived | 34813 | 26 | — | 0480-tools-1.js |
| loadAR | 34840 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34843 | 4 | — | 0480-tools-1.js |
| arApi | 34849 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34856 | 3 | — | 0480-tools-1.js |
| loadTech | 34862 | 4 | — | 0480-tools-1.js |
| jsonOf | 34866 | 1 | — | 0480-tools-1.js |
| techApi | 34867 | 23 | — | 0480-tools-1.js |
| openTech | 34890 | 3 | — | 0480-tools-1.js |
| openToolLine | 34894 | 1 | — | 0480-tools-1.js |
| itKindOf | 34899 | 17 | — | 0480-tools-1.js |
| itWork | 34916 | 4 | — | 0480-tools-1.js |
| itPreview | 34921 | 8 | — | 0480-tools-1.js |
| itCommit | 34930 | 13 | — | 0480-tools-1.js |
| updateItBand | 34946 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34962 | 3 | — | 0480-tools-1.js |
| useTool | 34965 | 12 | — | 0480-tools-1.js |
| toolRow | 34977 | 5 | — | 0480-tools-1.js |
| openTools | 34983 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35051 | 2 | — | 0480-tools-1.js |
| PV | 35054 | 23 | — | 0480-tools-1.js |
| PHYS | 35079 | 146 | — | 0480-tools-1.js |
| typedSig | 35227 | 8 | — | 0480-tools-1.js |
| sigRound | 35239 | 17 | — | 0480-tools-1.js |
| unitShow | 35257 | 1 | — | 0480-tools-1.js |
| supNum | 35258 | 1 | — | 0480-tools-1.js |
| unitDim | 35261 | 8 | — | 0480-tools-1.js |
| closedExpr | 35272 | 1 | — | 0480-tools-1.js |
| physValue | 35273 | 16 | — | 0480-tools-1.js |
| physParse | 35290 | 6 | — | 0480-tools-1.js |
| physAsk | 35309 | 1 | — | 0480-tools-1.js |
| physGate | 35311 | 21 | — | 0480-tools-1.js |
| physSolve | 35332 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35384 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35581 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35582 | 1 | — | 0480-tools-1.js |
| prRng | 35585 | 5 | — | 0480-tools-1.js |
| prGcd | 35590 | 1 | — | 0480-tools-1.js |
| prQ | 35591 | 1 | — | 0480-tools-1.js |
| prQtext | 35592 | 1 | — | 0480-tools-1.js |
| prPoly | 35595 | 9 | — | 0480-tools-1.js |
| prMake | 35605 | 75 | — | 0480-tools-1.js |
| prSteps | 35681 | 1 | — | 0480-tools-1.js |
| prAsk | 35682 | 6 | — | 0480-tools-1.js |
| prAnswer | 35689 | 8 | — | 0480-tools-1.js |
| prParts | 35698 | 7 | — | 0480-tools-1.js |
| prJudge | 35706 | 23 | — | 0480-tools-1.js |
| prHint | 35730 | 11 | — | 0480-tools-1.js |
| prRedo | 35741 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35742 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35743 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35747 | 2 | — | 0480-tools-1.js |
| prIsIT | 35749 | 1 | — | 0480-tools-1.js |
| prSub | 35750 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35751 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35752 | 76 | — | 0480-tools-1.js |
| prAskIT | 35828 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35854 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35866 | 18 | — | 0480-tools-1.js |
| prHintIT | 35885 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35913 | 32 | — | 0480-tools-1.js |
| itGoName | 36061 | 6 | — | 0490-tools-2.js |
| itGo | 36067 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36072 | 23 | — | 0490-tools-2.js |
| openITIndex | 36095 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36109 | 13 | — | 0490-tools-2.js |
| prPrint | 36122 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36132 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36242 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36326 | 1 | — | 0490-tools-2.js |
| cardOf | 36335 | 1 | — | 0490-tools-2.js |
| levelName | 36336 | 1 | — | 0490-tools-2.js |
| openLearn | 36337 | 31 | — | 0490-tools-2.js |
| cardGraph | 36369 | 37 | — | 0490-tools-2.js |
| cardExample | 36410 | 18 | — | 0490-tools-2.js |
| cardSection | 36428 | 1 | — | 0490-tools-2.js |
| symLearned | 36445 | 1 | — | 0490-tools-2.js |
| symDictInto | 36446 | 25 | — | 0490-tools-2.js |
| symExample | 36475 | 7 | — | 0490-tools-2.js |
| symSlider | 36483 | 28 | — | 0490-tools-2.js |
| openSymCard | 36512 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36539 | 33 | — | 0490-tools-2.js |
| openCard | 36573 | 35 | — | 0490-tools-2.js |
| autoArgs | 36609 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36610 | 27 | — | 0490-tools-2.js |
| keyWhere | 36641 | 8 | — | 0490-tools-2.js |
| howShown | 36649 | 1 | — | 0490-tools-2.js |
| howGo | 36650 | 1 | — | 0490-tools-2.js |
| howRow | 36651 | 9 | — | 0490-tools-2.js |
| cardForLine | 36661 | 24 | — | 0490-tools-2.js |
| cardKeys | 36686 | 1 | — | 0490-tools-2.js |
| cardHow | 36691 | 7 | — | 0490-tools-2.js |
| lsE | 36699 | 1 | — | 0490-tools-2.js |
| lsS | 36700 | 1 | — | 0490-tools-2.js |
| ownText | 36702 | 1 | — | 0490-tools-2.js |
| lessonFill | 36713 | 10 | — | 0490-tools-2.js |
| prHow | 36725 | 1 | — | 0490-tools-2.js |
| unitSheet | 36728 | 10 | — | 0490-tools-2.js |
| newestLine | 36741 | 1 | — | 0490-tools-2.js |
| openToolId | 36742 | 1 | — | 0490-tools-2.js |
| open3dTry | 36744 | 7 | — | 0490-tools-2.js |
| needLine | 36751 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36752 | 36 | — | 0490-tools-2.js |
| openAppCard | 36788 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36807 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36812 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36820 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36832 | 8 | — | 0500-lists.js |
| openLists | 36840 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36864 | 2 | — | 0510-result-actions.js |
| copyActs | 36866 | 1 | — | 0510-result-actions.js |
| valueSheet | 36867 | 6 | — | 0510-result-actions.js |
| resultSheet | 36881 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36894 | 7 | — | 0510-result-actions.js |
| keepResult | 36909 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36919 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37095 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37303 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37345 | 1 | — | 0520-settings.js |
| updateChips | 37346 | 12 | — | 0520-settings.js |
| fitBar | 37366 | 6 | — | 0520-settings.js |
| fitEntry | 37391 | 28 | — | 0520-settings.js |
| fieldInSight | 37421 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37431 | 10 | — | 0520-settings.js |
| precisionOther | 37442 | 6 | — | 0520-settings.js |
| cycle | 37448 | 7 | — | 0520-settings.js |
| quickNow | 37459 | 1 | — | 0520-settings.js |
| quickSheet | 37460 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37482 | 6 | — | 0520-settings.js |
| saveSettings | 37493 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37511 | 5 | — | 0530-about.js |
| shareApp | 37517 | 6 | — | 0530-about.js |
| sendFeedback | 37525 | 9 | — | 0530-about.js |
| openAbout | 37534 | 53 | — | 0530-about.js |
| loadLicenses | 37588 | 10 | — | 0530-about.js |
| openLicenses | 37598 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37627 | 1 | — | 0540-pro.js |
| proPrompt | 37633 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37670 | 5 | — | 0540-pro.js |
| openTerms | 37678 | 1 | — | 0540-pro.js |
| cautionLine | 37684 | 4 | — | 0540-pro.js |
| joinSentences | 37689 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37694 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37706 | 1 | — | 0540-pro.js |
| PRO_LINE | 37708 | 24 | — | 0540-pro.js |
| PRO_INFO | 37733 | 32 | — | 0540-pro.js |
| proFeatures | 37769 | 7 | — | 0540-pro.js |
| proIco | 37799 | 6 | — | 0540-pro.js |
| freeFeatures | 37806 | 6 | — | 0540-pro.js |
| openPro | 37812 | 7 | — | 0540-pro.js |
| proStrip | 37823 | 18 | — | 0540-pro.js |
| fillPro | 37841 | 78 | — | 0540-pro.js |
| buyPro | 37919 | 4 | — | 0540-pro.js |
| restorePro | 37923 | 5 | — | 0540-pro.js |
| proChanged | 37929 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37945 | 30 | — | 0550-export.js |
| plainNumber | 37980 | 4 | — | 0550-export.js |
| clearHistImport | 37992 | 4 | histImport | 0550-export.js |
| importHistory | 37996 | 6 | histImport | 0550-export.js |
| csvContext | 38017 | 6 | — | 0550-export.js |
| readContext | 38023 | 13 | — | 0550-export.js |
| mapSnapshot | 38036 | 1 | — | 0550-export.js |
| fitFormOk | 38041 | 1 | — | 0550-export.js |
| histArith | 38042 | 1 | — | 0550-export.js |
| histValueOk | 38043 | 1 | — | 0550-export.js |
| saysExact | 38046 | 1 | — | 0550-export.js |
| keptValueOk | 38047 | 1 | — | 0550-export.js |
| histDec | 38055 | 1 | — | 0550-export.js |
| histKindCell | 38063 | 1 | — | 0550-export.js |
| histValueCell | 38071 | 1 | — | 0550-export.js |
| histSolFits | 38074 | 9 | — | 0550-export.js |
| histValueFits | 38086 | 21 | — | 0550-export.js |
| histToolFromFile | 38111 | 15 | — | 0550-export.js |
| exprForm | 38130 | 1 | — | 0550-export.js |
| histKeyExpr | 38131 | 1 | — | 0550-export.js |
| histFromComma | 38133 | 7 | — | 0550-export.js |
| histFromFile | 38144 | 6 | — | 0550-export.js |
| histExprFromFile | 38153 | 4 | — | 0550-export.js |
| histMinute | 38159 | 1 | — | 0550-export.js |
| histFileSame | 38172 | 23 | — | 0550-export.js |
| histAnswerKey | 38198 | 6 | — | 0550-export.js |
| histSameLine | 38207 | 2 | — | 0550-export.js |
| renumberRead | 38213 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38228 | 6 | — | 0550-export.js |
| parseHistoryFile | 38235 | 98 | — | 0550-export.js |
| histCsvKey | 38358 | 1 | — | 0550-export.js |
| readHistoryFile | 38367 | 85 | histPinned | 0550-export.js |
| historyFileText | 38456 | 1 | — | 0550-export.js |
| exportHistory | 38459 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38483 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38488 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38496 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38506 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38512 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38521 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38539 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38569 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38592 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38604 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38615 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38653 | 7 | — | 0570-back-pause.js |
| resetKeys | 38664 | 5 | — | 0570-back-pause.js |
| resetSheet | 38669 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38694 | 12 | — | 0570-back-pause.js |
| undoReady | 38708 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38712 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38714 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38717 | 7 | — | 0570-back-pause.js |
| resetAll | 38724 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38754 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38763 | 23 | — | 0570-back-pause.js |
| defsOf | 38786 | 1 | — | 0570-back-pause.js |
| namesGone | 38788 | 10 | — | 0570-back-pause.js |
| putBackLater | 38801 | 7 | — | 0570-back-pause.js |
| lostSheet | 38810 | 10 | — | 0570-back-pause.js |
| resetUndo | 38820 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38881 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38890 | 4 | — | 0570-back-pause.js |
| plainObj | 38894 | 1 | — | 0570-back-pause.js |
| keptInner | 38896 | 1 | — | 0570-back-pause.js |
| nameOk | 38898 | 1 | — | 0570-back-pause.js |
| textOk | 38899 | 1 | — | 0570-back-pause.js |
| defVarOk | 38900 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38901 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38904 | 2 | — | 0570-back-pause.js |
| backupValue | 38907 | 57 | — | 0570-back-pause.js |
| backupCheck | 38967 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39016 | 4 | — | 0570-back-pause.js |
| utf8Size | 39041 | 10 | — | 0570-back-pause.js |
| megabytes | 39051 | 1 | — | 0570-back-pause.js |
| groupedInt | 39052 | 1 | — | 0570-back-pause.js |
| backupOver | 39054 | 35 | — | 0570-back-pause.js |
| backupData | 39090 | 24 | — | 0570-back-pause.js |
| backupExport | 39114 | 31 | — | 0570-back-pause.js |
| backupSaved | 39146 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39160 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39178 | 13 | — | 0570-back-pause.js |
| backupArrived | 39192 | 7 | — | 0570-back-pause.js |
| backupSheet | 39200 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39230 | 1 | — | 0570-back-pause.js |
| defineEach | 39232 | 13 | — | 0570-back-pause.js |
| backupApply | 39245 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39296 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39297 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39330 | 3 | — | 0580-boot.js |
| activeSkin | 39333 | 1 | — | 0580-boot.js |
| skinFace | 39335 | 6 | — | 0580-boot.js |
| openSettingAt | 39342 | 8 | — | 0580-boot.js |
| openThemes | 39351 | 5 | — | 0580-boot.js |
| closeSkinTip | 39361 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39362 | 21 | skinTip | 0580-boot.js |
| tellBars | 39386 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39396 | 7 | — | 0580-boot.js |
| addKeyHint | 39404 | 4 | — | 0580-boot.js |
| syncKeyHints | 39408 | 6 | — | 0580-boot.js |
| fitKeyHints | 39416 | 13 | — | 0580-boot.js |
| applyTheme | 39430 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39461 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39486 | 19 | — | 0580-boot.js |
| chooseLanguage | 39508 | 5 | — | 0580-boot.js |
| langAutoLabel | 39514 | 5 | — | 0580-boot.js |
| langAutoNote | 39519 | 1 | — | 0580-boot.js |
| setLanguage | 39520 | 27 | — | 0580-boot.js |
| laterScript | 39576 | 23 | — | 0580-boot.js |
| holdTaps | 39601 | 18 | — | 0580-boot.js |
| readKatex | 39620 | 19 | — | 0580-boot.js |
| wordsMoved | 39643 | 7 | — | 0580-boot.js |
| afterStart | 39650 | 1 | — | 0580-boot.js |
| boot | 39651 | 34 | — | 0580-boot.js |
| startEngine | 39687 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39689 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39736 | 7 | — | 0580-boot.js |
