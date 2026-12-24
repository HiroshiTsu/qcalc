# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,848、ページの関数の一番上の関数 1,701、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23728 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31786 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30817 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25144 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5474 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23472 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32542 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26586 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28636 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14235 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35295 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17192 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25799 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22557 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9351 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33600 | 189 | tools | 0480-tools-1.js |
| build3d | 19865 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21550 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20635 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17415 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22349 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11768 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30417 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26955 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33349 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16935 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17978 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4929 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16687 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14938 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11937 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28870 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11092 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27136 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8468 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27276 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30690 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12984 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37475 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5422 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5422 | 3 | 2 | commit, commitWork |
| skinTip | 37540 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5422 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12375 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12984 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36178 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2362 | 6 | 1 | foldKeys |
| dualKeys | 2318 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| rpnKeys | 2273 | 4 | 1 | buildKeypad |
| digitsSeen | 28062 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35692 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5422 | 2 | 1 | commitWork |
| flashTimer | 5767 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1028 | 1 | — | 0050-number-format.js |
| answerDisplay | 1030 | 1 | — | 0050-number-format.js |
| withSigns | 1031 | 7 | — | 0050-number-format.js |
| displayed | 1038 | 8 | — | 0050-number-format.js |
| mathSource | 1063 | 13 | — | 0050-number-format.js |
| commaMath | 1077 | 17 | — | 0050-number-format.js |
| decSign | 1095 | 1 | — | 0050-number-format.js |
| digitSpaces | 1107 | 27 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansAgain | 1721 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1744 | 6 | — | 0070-history.js |
| ansNowAt | 1751 | 6 | — | 0070-history.js |
| toAsk | 1772 | 1 | — | 0070-history.js |
| askUses | 1773 | 16 | — | 0070-history.js |
| saveHistoryNow | 1790 | 1 | — | 0070-history.js |
| trimHistory | 1793 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1852 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1858 | 1 | — | 0080-elements-1.js |
| histUser | 1859 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1860 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1886 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1901 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1912 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1934 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1940 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1959 | 1 | — | 0080-elements-1.js |
| pinchApply | 1962 | 9 | — | 0080-elements-1.js |
| freezeLong | 1975 | 9 | — | 0080-elements-1.js |
| thawLong | 1984 | 1 | — | 0080-elements-1.js |
| bindPinch | 1985 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2095 | 1 | — | 0080-elements-1.js |
| makeKey | 2134 | 46 | — | 0080-elements-1.js |
| bindPress | 2183 | 25 | — | 0080-elements-1.js |
| openVarPop | 2211 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2223 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2229 | 1 | — | 0080-elements-1.js |
| symPage | 2233 | 23 | — | 0080-elements-1.js |
| symFields | 2257 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2274 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2320 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2343 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2344 | 12 | — | 0080-elements-1.js |
| foldKeys | 2363 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2379 | 35 | — | 0080-elements-1.js |
| setPage | 2414 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2427 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2440 | 9 | — | 0080-elements-1.js |
| progOn | 2460 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2461 | 4 | — | 0080-elements-1.js |
| progType | 2466 | 7 | — | 0080-elements-1.js |
| progInt | 2474 | 5 | — | 0080-elements-1.js |
| progParts | 2479 | 11 | — | 0080-elements-1.js |
| progBand | 2491 | 10 | progEl | 0080-elements-1.js |
| progSave | 2501 | 1 | — | 0080-elements-1.js |
| rpnClean | 2517 | 10 | — | 0080-elements-1.js |
| rpnItem | 2528 | 8 | — | 0080-elements-1.js |
| rpnLine | 2537 | 1 | — | 0080-elements-1.js |
| rpnFill | 2539 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2546 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2553 | 1 | — | 0080-elements-1.js |
| rpnSave | 2555 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2556 | 1 | — | 0080-elements-1.js |
| rpnKey | 2560 | 7 | — | 0080-elements-1.js |
| rpnArg | 2570 | 14 | — | 0080-elements-1.js |
| rpnWork | 2587 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2597 | 1 | — | 0080-elements-1.js |
| rpnTake | 2598 | 16 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2826 | 34 | — | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 9 | — | 0080-elements-1.js |
| mlText | 2989 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2990 | 2 | — | 0080-elements-1.js |
| mlWords | 2993 | 5 | — | 0080-elements-1.js |
| mlInsert | 2999 | 14 | — | 0080-elements-1.js |
| mlAction | 3014 | 8 | — | 0080-elements-1.js |
| action | 3022 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3112 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3231 | 14 | — | 0080-elements-1.js |
| autosize | 3245 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3267 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3274 | 15 | — | 0080-elements-1.js |
| revealX | 3289 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3312 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3347 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3348 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3382 | 1 | — | 0086-key-modes.js |
| kmParen | 3384 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3390 | 5 | — | 0086-key-modes.js |
| kmBuild | 3395 | 12 | — | 0086-key-modes.js |
| kmTitle | 3407 | 1 | — | 0086-key-modes.js |
| kmChoose | 3408 | 5 | — | 0086-key-modes.js |
| kmSet | 3413 | 4 | — | 0086-key-modes.js |
| kmSync | 3418 | 22 | — | 0086-key-modes.js |
| kmLeave | 3441 | 1 | — | 0086-key-modes.js |
| focusExpr | 3442 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3455 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3474 | 9 | — | 0090-elements-2.js |
| givenExpr | 3490 | 21 | — | 0090-elements-2.js |
| normalizeField | 3511 | 7 | — | 0090-elements-2.js |
| noteField | 3528 | 9 | — | 0090-elements-2.js |
| stepField | 3537 | 13 | — | 0090-elements-2.js |
| syncTyping | 3552 | 1 | — | 0090-elements-2.js |
| exprChanged | 3553 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3574 | 1 | — | 0090-elements-2.js |
| asRead | 3575 | 1 | — | 0090-elements-2.js |
| treeProblem | 3577 | 17 | — | 0090-elements-2.js |
| isOpen | 3595 | 1 | — | 0090-elements-2.js |
| updateMathView | 3599 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3632 | 9 | — | 0090-elements-2.js |
| mathMarks | 3644 | 9 | — | 0090-elements-2.js |
| naturalSource | 3657 | 8 | — | 0090-elements-2.js |
| revealAt | 3665 | 10 | — | 0090-elements-2.js |
| revealIn | 3676 | 5 | — | 0090-elements-2.js |
| inputNotes | 3713 | 75 | — | 0090-elements-2.js |
| withNotes | 3790 | 10 | — | 0090-elements-2.js |
| previewFor | 3802 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3827 | 9 | — | 0090-elements-2.js |
| previewRefs | 3839 | 9 | — | 0090-elements-2.js |
| runPreview | 3848 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3885 | 16 | — | 0090-elements-2.js |
| resultOf | 3903 | 1 | — | 0090-elements-2.js |
| shownText | 3904 | 6 | — | 0090-elements-2.js |
| displayResult | 3910 | 6 | — | 0090-elements-2.js |
| copyResultText | 3918 | 5 | — | 0090-elements-2.js |
| latexOf | 3926 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3960 | 20 | — | 0090-elements-2.js |
| ungroupText | 3982 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3988 | 4 | — | 0090-elements-2.js |
| resultText | 3992 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4003 | 40 | — | 0090-elements-2.js |
| supText | 4056 | 1 | — | 0090-elements-2.js |
| topApprox | 4058 | 13 | — | 0090-elements-2.js |
| resultLines | 4072 | 7 | — | 0090-elements-2.js |
| hasUnits | 4080 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4086 | 7 | — | 0090-elements-2.js |
| numberNodes | 4096 | 41 | — | 0090-elements-2.js |
| plainInto | 4138 | 14 | — | 0090-elements-2.js |
| groupText | 4158 | 14 | — | 0090-elements-2.js |
| mathWords | 4176 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4240 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4271 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4308 | 7 | — | 0090-elements-2.js |
| showResult | 4315 | 20 | — | 0090-elements-2.js |
| showReply | 4335 | 1 | — | 0090-elements-2.js |
| fitLines | 4338 | 33 | — | 0090-elements-2.js |
| isMathWord | 4374 | 1 | — | 0090-elements-2.js |
| mathResult | 4377 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4588 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4589 | 6 | — | 0090-elements-2.js |
| argName | 4675 | 8 | — | 0090-elements-2.js |
| argNames | 4683 | 1 | — | 0090-elements-2.js |
| kindText | 4684 | 7 | — | 0090-elements-2.js |
| localMessage | 4693 | 16 | — | 0090-elements-2.js |
| sayable | 4717 | 1 | — | 0090-elements-2.js |
| POLE | 4718 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4719 | 1 | — | 0090-elements-2.js |
| typedCall | 4721 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4725 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4736 | 1 | — | 0100-giac-1.js |
| casKind | 4740 | 4 | — | 0100-giac-1.js |
| lateReply | 4744 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4746 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4757 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4758 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4768 | 7 | — | 0100-giac-1.js |
| casHint | 4776 | 13 | — | 0100-giac-1.js |
| casLoad | 4792 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4796 | 9 | — | 0100-giac-1.js |
| casFailText | 4807 | 1 | — | 0100-giac-1.js |
| casPlain | 4814 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4815 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4820 | 6 | — | 0100-giac-1.js |
| casChecks | 4829 | 1 | — | 0100-giac-1.js |
| casSame | 4830 | 1 | — | 0100-giac-1.js |
| casClose | 4830 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4831 | 1 | — | 0100-giac-1.js |
| casCheck | 4831 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4838 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4868 | 21 | — | 0100-giac-1.js |
| casAngled | 4894 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4900 | 16 | — | 0100-giac-1.js |
| casSigned | 4919 | 9 | — | 0100-giac-1.js |
| casTry | 4929 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5077 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5100 | 64 | — | 0100-giac-1.js |
| whyNone | 5165 | 6 | — | 0100-giac-1.js |
| topArgs | 5172 | 10 | — | 0100-giac-1.js |
| orderNote | 5184 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5187 | 1 | — | 0100-giac-1.js |
| engineForm | 5188 | 1 | — | 0100-giac-1.js |
| exactAgain | 5199 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5210 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5248 | 15 | — | 0100-giac-1.js |
| quantityName | 5263 | 1 | — | 0100-giac-1.js |
| dimText | 5265 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5277 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5282 | 25 | — | 0100-giac-1.js |
| showPreview | 5315 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5327 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5328 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5329 | 36 | — | 0100-giac-1.js |
| inchHint | 5368 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5379 | 1 | — | 0100-giac-1.js |
| symbolNote | 5382 | 21 | — | 0100-giac-1.js |
| inchNote | 5403 | 11 | — | 0100-giac-1.js |
| cutMessage | 5415 | 6 | — | 0100-giac-1.js |
| later | 5435 | 1 | — | 0100-giac-1.js |
| typedIn | 5436 | 1 | — | 0100-giac-1.js |
| commit | 5451 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5471 | 3 | — | 0100-giac-1.js |
| commitWork | 5474 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5759 | 1 | — | 0100-giac-1.js |
| keptStale | 5760 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5764 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5768 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5778 | 12 | — | 0100-giac-1.js |
| keepLine | 5790 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5831 | 20 | — | 0100-giac-1.js |
| releaseKept | 5853 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5885 | 1 | — | 0100-giac-1.js |
| keptCut | 5892 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5943 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5968 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5996 | 16 | — | 0100-giac-1.js |
| definitionMade | 6012 | 26 | — | 0100-giac-1.js |
| setInput | 6038 | 12 | — | 0100-giac-1.js |
| hasAns | 6056 | 1 | — | 0110-giac-2.js |
| ansResolved | 6057 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6078 | 7 | — | 0110-giac-2.js |
| announce | 6110 | 7 | — | 0110-giac-2.js |
| formBoxes | 6143 | 1 | — | 0110-giac-2.js |
| cfRow | 6145 | 1 | — | 0110-giac-2.js |
| cfCol | 6146 | 1 | — | 0110-giac-2.js |
| cfOp | 6147 | 1 | — | 0110-giac-2.js |
| cfBig | 6148 | 1 | — | 0110-giac-2.js |
| cfT | 6149 | 1 | — | 0110-giac-2.js |
| cfLbl | 6150 | 1 | — | 0110-giac-2.js |
| textWidth | 6250 | 1 | — | 0110-giac-2.js |
| cfTeX | 6252 | 1 | — | 0110-giac-2.js |
| renderTeX | 6253 | 4 | — | 0110-giac-2.js |
| scanBox | 6261 | 11 | — | 0110-giac-2.js |
| boxText | 6273 | 5 | — | 0110-giac-2.js |
| asUnknown | 6281 | 5 | — | 0110-giac-2.js |
| formUnknown | 6289 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6291 | 9 | — | 0110-giac-2.js |
| formVar | 6301 | 5 | — | 0110-giac-2.js |
| formValue | 6306 | 10 | — | 0110-giac-2.js |
| eqNames | 6317 | 4 | — | 0110-giac-2.js |
| countEq | 6321 | 1 | — | 0110-giac-2.js |
| formProblems | 6323 | 36 | — | 0110-giac-2.js |
| formMissing | 6360 | 9 | — | 0110-giac-2.js |
| openForm | 6370 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6493 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6555 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6579 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6629 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6633 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6668 | 7 | — | 0110-giac-2.js |
| showCellPos | 6675 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6680 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6709 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6719 | 1 | — | 0110-giac-2.js |
| buildEquations | 6720 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6754 | 2 | — | 0110-giac-2.js |
| removeEquation | 6756 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6767 | 6 | — | 0110-giac-2.js |
| eqSide | 6774 | 5 | — | 0110-giac-2.js |
| solveExpr | 6779 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6793 | 4 | — | 0110-giac-2.js |
| closeForm | 6797 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6809 | 4 | — | 0110-giac-2.js |
| focusBox | 6816 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6825 | 11 | — | 0110-giac-2.js |
| formEnter | 6839 | 17 | — | 0110-giac-2.js |
| formChanged | 6856 | 68 | — | 0110-giac-2.js |
| revealResult | 6928 | 14 | — | 0110-giac-2.js |
| formInsert | 6943 | 17 | — | 0110-giac-2.js |
| formCalculate | 6960 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6993 | 8 | — | 0110-giac-2.js |
| formRestore | 7001 | 8 | — | 0110-giac-2.js |
| formRemember | 7010 | 19 | — | 0110-giac-2.js |
| keepDraft | 7032 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7037 | 5 | — | 0110-giac-2.js |
| formStep | 7043 | 14 | — | 0110-giac-2.js |
| formClear | 7057 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7068 | 23 | — | 0110-giac-2.js |
| matrixCells | 7092 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7102 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7115 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7132 | 11 | — | 0110-giac-2.js |
| pasteValue | 7145 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7153 | 10 | — | 0110-giac-2.js |
| pastedValues | 7164 | 12 | — | 0110-giac-2.js |
| pasteText | 7178 | 6 | — | 0110-giac-2.js |
| clipApi | 7187 | 1 | — | 0110-giac-2.js |
| clipShow | 7190 | 4 | — | 0110-giac-2.js |
| clipLook | 7194 | 8 | — | 0110-giac-2.js |
| clipPaste | 7202 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7215 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7282 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7291 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7320 | 27 | — | 0110-giac-2.js |
| parseBlock | 7347 | 17 | — | 0110-giac-2.js |
| formPaste | 7364 | 42 | — | 0110-giac-2.js |
| splitTop | 7408 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7419 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7462 | 9 | — | 0110-giac-2.js |
| hasX | 7477 | 1 | — | 0110-giac-2.js |
| r6 | 7478 | 1 | — | 0110-giac-2.js |
| eqVars | 7479 | 4 | — | 0110-giac-2.js |
| formGraphable | 7483 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7503 | 12 | — | 0110-giac-2.js |
| around | 7515 | 1 | — | 0110-giac-2.js |
| pairText | 7516 | 1 | — | 0110-giac-2.js |
| formGraph | 7517 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7601 | 11 | — | 0120-giac-3.js |
| plotSystem | 7613 | 15 | — | 0120-giac-3.js |
| matrixRows | 7639 | 15 | — | 0120-giac-3.js |
| graphRoute | 7654 | 39 | — | 0120-giac-3.js |
| graphOf | 7693 | 23 | — | 0120-giac-3.js |
| graphLabel | 7717 | 2 | — | 0120-giac-3.js |
| plottable | 7724 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7733 | 1 | — | 0120-giac-3.js |
| beforeClose | 7735 | 4 | — | 0120-giac-3.js |
| selectBox | 7741 | 17 | — | 0120-giac-3.js |
| firstPart | 7760 | 1 | — | 0120-giac-3.js |
| referenceParts | 7774 | 1 | — | 0120-giac-3.js |
| referenceText | 7775 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7776 | 1 | — | 0120-giac-3.js |
| lineRefs | 7778 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7779 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7806 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7827 | 22 | — | 0120-giac-3.js |
| putAns | 7853 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7864 | 1 | — | 0120-giac-3.js |
| isOwnName | 7875 | 1 | — | 0120-giac-3.js |
| ansApart | 7876 | 1 | — | 0120-giac-3.js |
| ansFixed | 7877 | 12 | — | 0120-giac-3.js |
| ansNot | 7889 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7903 | 1 | — | 0120-giac-3.js |
| hasConstant | 7936 | 4 | — | 0120-giac-3.js |
| rowValue | 7941 | 9 | — | 0120-giac-3.js |
| insertText | 7953 | 1 | — | 0120-giac-3.js |
| wrapValue | 7954 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7957 | 7 | — | 0120-giac-3.js |
| roundHowText | 7965 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7971 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7977 | 1 | — | 0120-giac-3.js |
| sureZeros | 7982 | 5 | — | 0120-giac-3.js |
| farFrom | 7988 | 8 | — | 0120-giac-3.js |
| halfUlp | 7997 | 1 | — | 0120-giac-3.js |
| keptValue | 8005 | 9 | — | 0120-giac-3.js |
| applyUnc | 8016 | 1 | — | 0120-giac-3.js |
| settlePM | 8021 | 1 | — | 0120-giac-3.js |
| settleUnc | 8026 | 23 | — | 0120-giac-3.js |
| pmRight | 8066 | 1 | — | 0120-giac-3.js |
| lossKind | 8067 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8082 | 1 | — | 0120-giac-3.js |
| lossFound | 8086 | 18 | — | 0120-giac-3.js |
| settleLoss | 8106 | 35 | — | 0120-giac-3.js |
| lossPreview | 8143 | 6 | — | 0120-giac-3.js |
| decParts | 8151 | 1 | — | 0120-giac-3.js |
| sigDigits | 8153 | 1 | — | 0120-giac-3.js |
| roundSig | 8155 | 1 | — | 0120-giac-3.js |
| decAgree | 8157 | 1 | — | 0120-giac-3.js |
| curPrecision | 8159 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8163 | 1 | — | 0120-giac-3.js |
| ansBack | 8179 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8197 | 1 | — | 0120-giac-3.js |
| bigGet | 8203 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8206 | 1 | — | 0120-giac-3.js |
| bigTried | 8207 | 1 | — | 0120-giac-3.js |
| hpGet | 8208 | 1 | — | 0120-giac-3.js |
| selUnc | 8212 | 5 | — | 0120-giac-3.js |
| lineUsable | 8218 | 1 | — | 0120-giac-3.js |
| refApprox | 8220 | 7 | — | 0120-giac-3.js |
| refineRefs | 8231 | 36 | — | 0120-giac-3.js |
| askExact | 8273 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8281 | 10 | — | 0120-giac-3.js |
| knowSure | 8293 | 26 | — | 0120-giac-3.js |
| sureRefs | 8320 | 6 | — | 0120-giac-3.js |
| lineAgain | 8331 | 1 | — | 0120-giac-3.js |
| ungrouped | 8332 | 1 | — | 0120-giac-3.js |
| bigExact | 8333 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8374 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8386 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8392 | 4 | — | 0120-giac-3.js |
| insertResult | 8397 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8435 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8444 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8446 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8452 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8453 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8461 | 1 | — | 0120-giac-3.js |
| renderHistory | 8469 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8508 | 4 | — | 0120-giac-3.js |
| drawOlder | 8512 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8527 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8531 | 12 | — | 0120-giac-3.js |
| historyItem | 8544 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8607 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8633 | 16 | — | 0120-giac-3.js |
| oneItems | 8656 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8657 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8658 | 11 | — | 0120-giac-3.js |
| oneLines | 8669 | 14 | — | 0120-giac-3.js |
| edgeFade | 8685 | 6 | — | 0120-giac-3.js |
| fadeSel | 8695 | 1 | — | 0120-giac-3.js |
| fadesIn | 8696 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8709 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8721 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8752 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8804 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8805 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8813 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8848 | 1 | — | 0120-giac-3.js |
| historyMenu | 8849 | 93 | — | 0120-giac-3.js |
| functionOfX | 8945 | 8 | — | 0120-giac-3.js |
| outerParens | 8954 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8973 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9032 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9042 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9052 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9065 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9069 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9081 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9083 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9096 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9099 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9119 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9125 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9126 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9133 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9163 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9164 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9168 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9186 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9304 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9351 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9542 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9604 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9639 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9660 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10774 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10788 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10791 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10797 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10798 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10815 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10819 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10820 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10832 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10842 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10904 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10944 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11076 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11118 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11125 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11126 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11138 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11139 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11140 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11141 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11147 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11173 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11184 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11198 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11266 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11308 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11317 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11326 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11335 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11345 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11361 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11369 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11375 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11391 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11396 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11408 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11409 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11411 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11414 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11420 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11433 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11434 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11436 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11443 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11461 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11472 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11477 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11491 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11507 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11514 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11522 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11523 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11572 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11574 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11618 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11636 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11644 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11665 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11666 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11679 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11695 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11729 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11743 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11750 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11751 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11763 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11768 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11929 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11939 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11957 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11966 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11987 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11993 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12014 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12020 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12030 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12045 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12077 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12082 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12121 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12151 | 4 | — | 0150-a-line-of-the.js |
| layers | 12155 | 17 | — | 0150-a-line-of-the.js |
| panel | 12174 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12219 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12294 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12302 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12319 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12376 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12381 | 14 | — | 0160-examples.js |
| runStarter | 12395 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12405 | 1 | — | 0160-examples.js |
| useExample | 12547 | 5 | — | 0160-examples.js |
| openExamples | 12552 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12586 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12626 | 7 | — | 0170-catalogs.js |
| catName | 12670 | 1 | — | 0170-catalogs.js |
| openCatalog | 12823 | 68 | — | 0170-catalogs.js |
| localName | 12896 | 8 | — | 0170-catalogs.js |
| catalogRow | 12904 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12944 | 6 | — | 0170-catalogs.js |
| argSep | 12952 | 1 | — | 0170-catalogs.js |
| syntaxText | 12953 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12964 | 4 | — | 0170-catalogs.js |
| useItem | 12968 | 5 | — | 0170-catalogs.js |
| unitText | 13010 | 5 | — | 0170-catalogs.js |
| loadSugData | 13015 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13022 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13050 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13066 | 15 | — | 0170-catalogs.js |
| unitsIn | 13083 | 14 | — | 0170-catalogs.js |
| unitNote | 13097 | 1 | — | 0170-catalogs.js |
| conversionChips | 13136 | 13 | — | 0170-catalogs.js |
| nameChips | 13151 | 40 | — | 0170-catalogs.js |
| unitCategory | 13192 | 4 | — | 0170-catalogs.js |
| showSuggest | 13196 | 11 | — | 0170-catalogs.js |
| applySuggest | 13208 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13235 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13277 | 62 | — | 0170-catalogs.js |
| argContext | 13345 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13363 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13400 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13432 | 1 | — | 0180-plot.js |
| topParts | 13434 | 12 | — | 0180-plot.js |
| topEquals | 13447 | 9 | — | 0180-plot.js |
| polarText | 13457 | 1 | — | 0180-plot.js |
| lineItems | 13459 | 28 | — | 0180-plot.js |
| equal2dKey | 13491 | 1 | — | 0180-plot.js |
| equal2dFor | 13492 | 9 | — | 0180-plot.js |
| plotItems | 13501 | 7 | — | 0180-plot.js |
| itemDefines | 13511 | 1 | — | 0180-plot.js |
| boxKind | 13526 | 1 | — | 0180-plot.js |
| tRange | 13528 | 1 | — | 0180-plot.js |
| sampleCurve | 13530 | 28 | — | 0180-plot.js |
| marchCells | 13560 | 48 | — | 0180-plot.js |
| gridAxis | 13608 | 1 | — | 0180-plot.js |
| computeImplicit | 13610 | 50 | — | 0180-plot.js |
| implicitWindow | 13661 | 8 | — | 0180-plot.js |
| shownExpr | 13672 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13684 | 1 | — | 0190-sliders.js |
| fkLetters | 13687 | 4 | — | 0190-sliders.js |
| sliderLetters | 13691 | 10 | — | 0190-sliders.js |
| withSliders | 13702 | 4 | — | 0190-sliders.js |
| sliderOf | 13709 | 9 | — | 0190-sliders.js |
| sliderSet | 13718 | 5 | — | 0190-sliders.js |
| sliderValues | 13723 | 5 | — | 0190-sliders.js |
| sliderShown | 13728 | 1 | — | 0190-sliders.js |
| sliderBox | 13731 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13859 | 22 | — | 0190-sliders.js |
| sliderGif | 13883 | 39 | — | 0190-sliders.js |
| frameWithBand | 13923 | 12 | — | 0190-sliders.js |
| closedCurve | 13937 | 6 | — | 0190-sliders.js |
| selfCrossings | 13949 | 35 | — | 0190-sliders.js |
| crossesItself | 13984 | 38 | — | 0190-sliders.js |
| polarCover | 14031 | 40 | — | 0190-sliders.js |
| overlapShare | 14071 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14111 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14142 | 1 | — | 0190-sliders.js |
| curveValue | 14143 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14161 | 23 | — | 0190-sliders.js |
| computeCurves | 14184 | 12 | — | 0190-sliders.js |
| curvesBox | 14197 | 8 | — | 0190-sliders.js |
| drawCurves | 14205 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14225 | 10 | — | 0190-sliders.js |
| openPlot | 14235 | 212 | — | 0190-sliders.js |
| openPlotWith | 14455 | 30 | — | 0190-sliders.js |
| askEngine | 14490 | 4 | — | 0190-sliders.js |
| askNumber | 14499 | 4 | — | 0190-sliders.js |
| askText | 14505 | 1 | — | 0190-sliders.js |
| withoutC | 14509 | 8 | — | 0190-sliders.js |
| applyPending | 14518 | 45 | — | 0190-sliders.js |
| compute | 14563 | 98 | — | 0190-sliders.js |
| autoView | 14661 | 50 | — | 0190-sliders.js |
| ctlRoom | 14712 | 4 | — | 0190-sliders.js |
| withoutRoom | 14717 | 5 | — | 0190-sliders.js |
| gifRoom | 14723 | 5 | — | 0190-sliders.js |
| niceStep | 14728 | 6 | — | 0190-sliders.js |
| fmt | 14735 | 7 | — | 0190-sliders.js |
| gridValues | 14744 | 8 | — | 0190-sliders.js |
| viewOk | 14753 | 4 | — | 0190-sliders.js |
| draw | 14757 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14868 | 27 | — | 0190-sliders.js |
| shortValue | 14897 | 10 | — | 0190-sliders.js |
| zoom | 14907 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14938 | 134 | — | 0190-sliders.js |
| showPoint | 15072 | 22 | — | 0190-sliders.js |
| setItems | 15095 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15127 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15175 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15176 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15181 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15197 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15201 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15202 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15217 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15246 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15256 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15277 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15329 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15333 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15334 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15340 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15351 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15362 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15372 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15398 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15414 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15435 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15449 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15468 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15488 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15501 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15530 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15535 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15558 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15578 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15601 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15607 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15614 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15633 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15664 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15676 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15689 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15691 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15696 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15702 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15703 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15705 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15706 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15713 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15724 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15752 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15820 | 62 | — | 0230-area.js |
| syncAreaBox | 15883 | 8 | — | 0230-area.js |
| setAreaOpen | 15893 | 11 | — | 0230-area.js |
| revToggled | 15906 | 11 | — | 0230-area.js |
| revFailed | 15925 | 6 | — | 0230-area.js |
| revLit | 15931 | 1 | — | 0230-area.js |
| revTo3d | 15932 | 25 | — | 0230-area.js |
| revHint | 15959 | 13 | — | 0230-area.js |
| revReady | 15974 | 7 | — | 0230-area.js |
| buildShapes | 15985 | 27 | — | 0230-area.js |
| buildShapes2d | 16012 | 1 | — | 0230-area.js |
| drawShape2d | 16015 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16027 | 23 | — | 0230-area.js |
| areaG | 16050 | 1 | — | 0230-area.js |
| areaTyped | 16054 | 1 | — | 0230-area.js |
| areaPairChanged | 16055 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16127 | 16 | — | 0230-area.js |
| findCrossings | 16147 | 35 | — | 0230-area.js |
| crossingsOver | 16185 | 12 | — | 0230-area.js |
| niceNumber | 16199 | 14 | — | 0230-area.js |
| short | 16213 | 1 | — | 0230-area.js |
| splitRoots | 16215 | 8 | — | 0230-area.js |
| computeArea | 16226 | 11 | — | 0230-area.js |
| areaNotDrawn | 16238 | 10 | — | 0230-area.js |
| areaKey | 16249 | 4 | — | 0230-area.js |
| showAreaMode | 16253 | 7 | — | 0230-area.js |
| setAreaMode | 16260 | 11 | — | 0230-area.js |
| revealArea | 16272 | 9 | — | 0230-area.js |
| computeAreaOnly | 16282 | 75 | — | 0230-area.js |
| seriesY | 16359 | 11 | — | 0230-area.js |
| drawArea | 16370 | 88 | — | 0230-area.js |
| fmtK | 16459 | 5 | — | 0230-area.js |
| revState | 16465 | 4 | — | 0230-area.js |
| revUndoable | 16469 | 12 | — | 0230-area.js |
| revRestore | 16481 | 7 | — | 0230-area.js |
| revOpen | 16489 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16508 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16509 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16511 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16516 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16528 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16531 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16546 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16580 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16587 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16595 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16616 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16626 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16630 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16685 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16687 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16825 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16852 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16935 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17081 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17113 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17126 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17142 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17143 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17145 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17157 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17170 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17177 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17181 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17192 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17398 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17415 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17580 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17598 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17601 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17625 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17645 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17652 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17677 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17690 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17756 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17869 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17904 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17917 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17947 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17969 | 1 | — | 0260-volume.js |
| shapeTo3d | 17971 | 7 | — | 0260-volume.js |
| buildVolume3d | 17978 | 143 | — | 0260-volume.js |
| volumeAuto | 18123 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18135 | 6 | — | 0260-volume.js |
| drawSphere | 18143 | 26 | — | 0260-volume.js |
| clearVolume | 18170 | 8 | — | 0260-volume.js |
| setVolumeShade | 18180 | 15 | — | 0260-volume.js |
| solidNow | 18203 | 7 | — | 0260-volume.js |
| showSolidValues | 18210 | 17 | — | 0260-volume.js |
| solidRefresh | 18228 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18233 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18240 | 30 | — | 0260-volume.js |
| volumeSetup | 18271 | 10 | — | 0260-volume.js |
| realRegion | 18291 | 10 | — | 0260-volume.js |
| findRealRegion | 18301 | 58 | — | 0260-volume.js |
| signChanges | 18360 | 9 | — | 0260-volume.js |
| polar | 18369 | 1 | — | 0260-volume.js |
| regionExpr | 18372 | 6 | — | 0260-volume.js |
| regionNumeric | 18380 | 10 | — | 0260-volume.js |
| regionDigits | 18391 | 1 | — | 0260-volume.js |
| regionExact | 18397 | 1 | — | 0260-volume.js |
| regionIntegral | 18400 | 9 | — | 0260-volume.js |
| aboutValue | 18410 | 1 | — | 0260-volume.js |
| computeVolume | 18413 | 32 | — | 0260-volume.js |
| encOffer | 18448 | 9 | — | 0260-volume.js |
| computeSurface | 18459 | 64 | — | 0260-volume.js |
| encD | 18546 | 1 | — | 0260-volume.js |
| encGrid | 18548 | 5 | — | 0260-volume.js |
| encParts | 18554 | 22 | — | 0260-volume.js |
| encEdge | 18578 | 14 | — | 0260-volume.js |
| nearSimples | 18593 | 12 | — | 0260-volume.js |
| nearSimple | 18605 | 1 | — | 0260-volume.js |
| shiftSq | 18607 | 1 | — | 0260-volume.js |
| encValues | 18609 | 1 | — | 0260-volume.js |
| encRound | 18611 | 39 | — | 0260-volume.js |
| encRect | 18652 | 33 | — | 0260-volume.js |
| encSum | 18687 | 28 | — | 0260-volume.js |
| encNumeric | 18717 | 6 | — | 0260-volume.js |
| encText | 18724 | 12 | — | 0260-volume.js |
| encExpr | 18738 | 13 | — | 0260-volume.js |
| encIntegral | 18753 | 20 | — | 0260-volume.js |
| encRegion | 18776 | 34 | — | 0260-volume.js |
| computeEnclosed | 18811 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18901 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18902 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18915 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18927 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18948 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18950 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19050 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19123 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19140 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19140 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19142 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19149 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19164 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19172 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19178 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19212 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19222 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19234 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19318 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19324 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19333 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19412 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19414 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19423 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19448 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19479 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19545 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19565 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19578 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19589 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19590 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19596 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19654 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19655 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19655 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19656 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19657 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19658 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19659 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19696 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19710 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19711 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19717 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19741 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19750 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19785 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19792 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19795 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19802 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19820 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19826 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19852 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19859 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19864 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19865 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20053 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20066 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20116 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20124 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20140 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20174 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20192 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20193 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20200 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20206 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20218 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20223 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20238 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20257 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20278 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20328 | 10 | — | 0290-3d-plot-1.js |
| labText | 20339 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20342 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20343 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20354 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20369 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20374 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20393 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20408 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20437 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20439 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20441 | 1 | — | 0290-3d-plot-1.js |
| digits | 20443 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20453 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20457 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20464 | 29 | — | 0290-3d-plot-1.js |
| digText | 20494 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20503 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20505 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20507 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20511 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20523 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20603 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20612 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20628 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20635 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20808 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20835 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20864 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20885 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20897 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20910 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20923 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20981 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20984 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21013 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21091 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21122 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21163 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21208 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21215 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21221 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21230 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21235 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21241 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21242 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21243 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21247 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21248 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21249 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21257 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21309 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21333 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21390 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21420 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21453 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21477 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21484 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21543 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21550 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21761 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21780 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21823 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21826 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21827 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21829 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21833 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21839 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21954 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22003 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22023 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22158 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22171 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22228 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22349 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22514 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22557 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22758 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22779 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22781 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22792 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22811 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22842 | 1 | — | 0310-3d-plot-3.js |
| pp | 22844 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22847 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22854 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22864 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22871 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22909 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22949 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22957 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22964 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22994 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22996 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23003 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23020 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23034 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23109 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23224 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23294 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23323 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23376 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23401 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23460 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23472 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23724 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23728 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24515 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24528 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24549 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24580 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24800 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24801 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24803 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24812 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24813 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24815 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24818 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24819 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24825 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24836 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24837 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24850 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24883 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24897 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24917 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24940 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24964 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24984 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25001 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25006 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25012 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25026 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25027 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25044 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25070 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25081 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25105 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25118 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25144 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25684 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25690 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25692 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25711 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25769 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25773 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25779 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25787 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25799 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26001 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26063 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26066 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26069 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26070 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26071 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26097 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26104 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26116 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26125 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26145 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26168 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26174 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26178 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26197 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26235 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26279 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26313 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26316 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26324 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26336 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26349 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26361 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26372 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26391 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26404 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26426 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26433 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26445 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26450 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26495 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26523 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26538 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26586 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26806 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26831 | 14 | — | 0380-user-definitions.js |
| noteNames | 26846 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26865 | 8 | — | 0380-user-definitions.js |
| noArgument | 26874 | 1 | — | 0380-user-definitions.js |
| savedForm | 26876 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26881 | 30 | — | 0380-user-definitions.js |
| renameDef | 26915 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26926 | 5 | — | 0380-user-definitions.js |
| defsNow | 26932 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26938 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26954 | 1 | — | 0380-user-definitions.js |
| openDefs | 26955 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27110 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27118 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27137 | 9 | — | 0390-exchange-rates.js |
| openRates | 27157 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27192 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27202 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27203 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27212 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27223 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27233 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27277 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27298 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27310 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27323 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27336 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27337 | 28 | — | 0400-history-search-selection.js |
| selKey | 27370 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27371 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27395 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27420 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27428 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27457 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27465 | 12 | — | 0400-history-search-selection.js |
| selMore | 27477 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27550 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27555 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27567 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27568 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27584 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27593 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27619 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27645 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27659 | 7 | — | 0410-memory-keys.js |
| showMemory | 27666 | 10 | — | 0410-memory-keys.js |
| memOp | 27682 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27700 | 3 | — | 0410-memory-keys.js |
| memAdd | 27705 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27774 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27791 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27796 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27813 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27823 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27829 | 5 | — | 0420-what-is-new.js |
| closeNews | 27836 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27837 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27893 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27916 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27917 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27920 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27931 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27933 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27962 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27972 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27977 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27986 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28036 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28038 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28054 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28063 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28072 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28090 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28112 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28130 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28139 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28156 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28159 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28165 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28174 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28184 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28195 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28220 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28224 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28231 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28252 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28253 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28267 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28273 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28279 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28294 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28398 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28405 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28433 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28439 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28448 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28455 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28462 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28464 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28470 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28475 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28480 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28481 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28482 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28491 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28496 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28507 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28514 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28538 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28541 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28558 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28589 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28596 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28599 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28602 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28606 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28617 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28636 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28855 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28873 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28875 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28883 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28886 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28895 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28902 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28909 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28937 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28938 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28942 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28954 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28968 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29030 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29063 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29151 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29164 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29201 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29203 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29205 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29208 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29215 | 1 | — | 0440-everyday-calculations.js |
| grown | 29218 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29220 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29299 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29301 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29340 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29347 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29349 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29350 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29354 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29356 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29359 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29363 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29363 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29365 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29366 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29367 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29369 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29371 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29384 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29388 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29389 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29393 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29452 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29462 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29472 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29570 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29644 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29693 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29770 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29810 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29816 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29874 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29881 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29883 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29903 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29904 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29905 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29907 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29910 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29911 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29957 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29972 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29976 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29982 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29988 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30037 | 4 | — | 0450-conversion.js |
| fuelTo | 30041 | 1 | — | 0450-conversion.js |
| fuelFrom | 30042 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30045 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30064 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30066 | 5 | — | 0460-statistics-1.js |
| statNum | 30072 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30087 | 5 | — | 0460-statistics-1.js |
| statVal | 30096 | 4 | — | 0460-statistics-1.js |
| statPlain | 30108 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30119 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30131 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30143 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30156 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30163 | 4 | — | 0460-statistics-1.js |
| statMedian | 30173 | 1 | — | 0460-statistics-1.js |
| statSum | 30177 | 5 | — | 0460-statistics-1.js |
| statOne | 30183 | 17 | — | 0460-statistics-1.js |
| allSame | 30203 | 1 | — | 0460-statistics-1.js |
| statLine | 30206 | 17 | — | 0460-statistics-1.js |
| statR2 | 30225 | 10 | — | 0460-statistics-1.js |
| statModels | 30236 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30353 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30366 | 21 | — | 0460-statistics-1.js |
| slipKey | 30415 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30417 | 155 | — | 0460-statistics-1.js |
| importDecode | 30587 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30604 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30625 | 7 | — | 0460-statistics-1.js |
| importParse | 30633 | 33 | — | 0460-statistics-1.js |
| importFailText | 30666 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30677 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30692 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30767 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30791 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30797 | 2 | — | 0460-statistics-1.js |
| noteWord | 30801 | 1 | — | 0460-statistics-1.js |
| noteUses | 30803 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30817 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31491 | 9 | — | 0460-statistics-1.js |
| DISTS | 31501 | 7 | — | 0460-statistics-1.js |
| distCheck | 31510 | 7 | — | 0460-statistics-1.js |
| distPdf | 31518 | 14 | — | 0460-statistics-1.js |
| distMoments | 31553 | 7 | — | 0470-statistics-2.js |
| distRange | 31560 | 8 | — | 0470-statistics-2.js |
| distExpr | 31574 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31591 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31634 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31662 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31678 | 8 | — | 0470-statistics-2.js |
| tickNum | 31686 | 1 | — | 0470-statistics-2.js |
| binStep | 31690 | 10 | — | 0470-statistics-2.js |
| statPoly | 31701 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31722 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31724 | 1 | — | 0470-statistics-2.js |
| statsNow | 31730 | 1 | — | 0470-statistics-2.js |
| statsWith | 31737 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31749 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31772 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31786 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32528 | 5 | — | 0470-statistics-2.js |
| convertPane | 32535 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32542 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32972 | 1 | — | 0480-tools-1.js |
| toolMatches | 32973 | 6 | — | 0480-tools-1.js |
| toolTexts | 32984 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32997 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33006 | 4 | — | 0480-tools-1.js |
| toolMoment | 33015 | 1 | — | 0480-tools-1.js |
| toolCopy | 33016 | 1 | — | 0480-tools-1.js |
| toolKeep | 33017 | 1 | — | 0480-tools-1.js |
| toolMemo | 33019 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33020 | 1 | — | 0480-tools-1.js |
| itApi | 33021 | 8 | — | 0480-tools-1.js |
| loadCAD | 33030 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33036 | 4 | — | 0480-tools-1.js |
| cadApi | 33040 | 12 | — | 0480-tools-1.js |
| openCAD | 33052 | 4 | — | 0480-tools-1.js |
| pickCad | 33058 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33083 | 8 | — | 0480-tools-1.js |
| cadArrived | 33091 | 26 | — | 0480-tools-1.js |
| loadAR | 33118 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33121 | 4 | — | 0480-tools-1.js |
| arApi | 33127 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33134 | 3 | — | 0480-tools-1.js |
| loadTech | 33140 | 4 | — | 0480-tools-1.js |
| jsonOf | 33144 | 1 | — | 0480-tools-1.js |
| techApi | 33145 | 23 | — | 0480-tools-1.js |
| openTech | 33168 | 3 | — | 0480-tools-1.js |
| openToolLine | 33172 | 1 | — | 0480-tools-1.js |
| itKindOf | 33177 | 15 | — | 0480-tools-1.js |
| itWork | 33192 | 4 | — | 0480-tools-1.js |
| itPreview | 33197 | 8 | — | 0480-tools-1.js |
| itCommit | 33206 | 11 | — | 0480-tools-1.js |
| updateItBand | 33220 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33236 | 3 | — | 0480-tools-1.js |
| useTool | 33239 | 11 | — | 0480-tools-1.js |
| toolRow | 33250 | 5 | — | 0480-tools-1.js |
| openTools | 33255 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33321 | 2 | — | 0480-tools-1.js |
| PV | 33324 | 23 | — | 0480-tools-1.js |
| PHYS | 33349 | 144 | — | 0480-tools-1.js |
| sigDigits | 33494 | 8 | — | 0480-tools-1.js |
| sigRound | 33504 | 13 | — | 0480-tools-1.js |
| unitShow | 33518 | 1 | — | 0480-tools-1.js |
| supNum | 33519 | 1 | — | 0480-tools-1.js |
| unitDim | 33522 | 8 | — | 0480-tools-1.js |
| closedExpr | 33533 | 1 | — | 0480-tools-1.js |
| physValue | 33534 | 16 | — | 0480-tools-1.js |
| physParse | 33551 | 6 | — | 0480-tools-1.js |
| physSolve | 33558 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33600 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33797 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33798 | 1 | — | 0480-tools-1.js |
| prRng | 33801 | 5 | — | 0480-tools-1.js |
| prGcd | 33806 | 1 | — | 0480-tools-1.js |
| prQ | 33807 | 1 | — | 0480-tools-1.js |
| prQtext | 33808 | 1 | — | 0480-tools-1.js |
| prPoly | 33811 | 9 | — | 0480-tools-1.js |
| prMake | 33821 | 75 | — | 0480-tools-1.js |
| prSteps | 33897 | 1 | — | 0480-tools-1.js |
| prAsk | 33898 | 6 | — | 0480-tools-1.js |
| prAnswer | 33905 | 8 | — | 0480-tools-1.js |
| prParts | 33914 | 7 | — | 0480-tools-1.js |
| prJudge | 33922 | 23 | — | 0480-tools-1.js |
| prHint | 33946 | 11 | — | 0480-tools-1.js |
| prRedo | 33957 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33958 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33959 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33963 | 2 | — | 0480-tools-1.js |
| prIsIT | 33965 | 1 | — | 0480-tools-1.js |
| prSub | 33966 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33967 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33968 | 76 | — | 0480-tools-1.js |
| prAskIT | 34044 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34070 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34082 | 18 | — | 0480-tools-1.js |
| prHintIT | 34101 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34129 | 32 | — | 0480-tools-1.js |
| itGoName | 34277 | 6 | — | 0490-tools-2.js |
| itGo | 34283 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34288 | 23 | — | 0490-tools-2.js |
| openITIndex | 34311 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34325 | 13 | — | 0490-tools-2.js |
| prPrint | 34338 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34348 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34458 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34542 | 1 | — | 0490-tools-2.js |
| cardOf | 34551 | 1 | — | 0490-tools-2.js |
| levelName | 34552 | 1 | — | 0490-tools-2.js |
| openLearn | 34553 | 30 | — | 0490-tools-2.js |
| cardGraph | 34584 | 37 | — | 0490-tools-2.js |
| cardExample | 34625 | 18 | — | 0490-tools-2.js |
| cardSection | 34643 | 1 | — | 0490-tools-2.js |
| symLearned | 34660 | 1 | — | 0490-tools-2.js |
| symDictInto | 34661 | 25 | — | 0490-tools-2.js |
| symExample | 34690 | 7 | — | 0490-tools-2.js |
| symSlider | 34698 | 28 | — | 0490-tools-2.js |
| openSymCard | 34727 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34754 | 33 | — | 0490-tools-2.js |
| openCard | 34788 | 34 | — | 0490-tools-2.js |
| autoArgs | 34823 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34824 | 27 | — | 0490-tools-2.js |
| keyWhere | 34855 | 8 | — | 0490-tools-2.js |
| howShown | 34863 | 1 | — | 0490-tools-2.js |
| howGo | 34864 | 1 | — | 0490-tools-2.js |
| howRow | 34865 | 9 | — | 0490-tools-2.js |
| cardForLine | 34875 | 24 | — | 0490-tools-2.js |
| cardKeys | 34900 | 1 | — | 0490-tools-2.js |
| cardHow | 34905 | 7 | — | 0490-tools-2.js |
| lsE | 34913 | 1 | — | 0490-tools-2.js |
| lsS | 34914 | 1 | — | 0490-tools-2.js |
| ownText | 34916 | 1 | — | 0490-tools-2.js |
| lessonFill | 34927 | 10 | — | 0490-tools-2.js |
| prHow | 34939 | 1 | — | 0490-tools-2.js |
| unitSheet | 34942 | 10 | — | 0490-tools-2.js |
| newestLine | 34955 | 1 | — | 0490-tools-2.js |
| openToolId | 34956 | 1 | — | 0490-tools-2.js |
| open3dTry | 34957 | 7 | — | 0490-tools-2.js |
| needLine | 34964 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34965 | 36 | — | 0490-tools-2.js |
| openAppCard | 35001 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35020 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35025 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35033 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35045 | 8 | — | 0500-lists.js |
| openLists | 35053 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35077 | 2 | — | 0510-result-actions.js |
| copyActs | 35079 | 1 | — | 0510-result-actions.js |
| valueSheet | 35080 | 6 | — | 0510-result-actions.js |
| resultSheet | 35094 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35107 | 7 | — | 0510-result-actions.js |
| keepResult | 35121 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35295 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35503 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35545 | 1 | — | 0520-settings.js |
| updateChips | 35546 | 12 | — | 0520-settings.js |
| fitBar | 35566 | 6 | — | 0520-settings.js |
| fitEntry | 35591 | 26 | — | 0520-settings.js |
| fieldInSight | 35619 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35629 | 10 | — | 0520-settings.js |
| precisionOther | 35640 | 6 | — | 0520-settings.js |
| cycle | 35646 | 7 | — | 0520-settings.js |
| quickNow | 35657 | 1 | — | 0520-settings.js |
| quickSheet | 35658 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35680 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35702 | 5 | — | 0530-about.js |
| shareApp | 35708 | 6 | — | 0530-about.js |
| sendFeedback | 35716 | 9 | — | 0530-about.js |
| openAbout | 35725 | 51 | — | 0530-about.js |
| loadLicenses | 35777 | 10 | — | 0530-about.js |
| openLicenses | 35787 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35816 | 1 | — | 0540-pro.js |
| proPrompt | 35822 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35859 | 5 | — | 0540-pro.js |
| openTerms | 35867 | 1 | — | 0540-pro.js |
| cautionLine | 35873 | 4 | — | 0540-pro.js |
| joinSentences | 35878 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35883 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35895 | 1 | — | 0540-pro.js |
| PRO_LINE | 35897 | 24 | — | 0540-pro.js |
| PRO_INFO | 35922 | 32 | — | 0540-pro.js |
| proFeatures | 35958 | 7 | — | 0540-pro.js |
| proIco | 35988 | 6 | — | 0540-pro.js |
| freeFeatures | 35995 | 6 | — | 0540-pro.js |
| openPro | 36001 | 7 | — | 0540-pro.js |
| proStrip | 36012 | 18 | — | 0540-pro.js |
| fillPro | 36030 | 78 | — | 0540-pro.js |
| buyPro | 36108 | 4 | — | 0540-pro.js |
| restorePro | 36112 | 5 | — | 0540-pro.js |
| proChanged | 36118 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36134 | 30 | — | 0550-export.js |
| plainNumber | 36169 | 4 | — | 0550-export.js |
| clearHistImport | 36181 | 4 | histImport | 0550-export.js |
| importHistory | 36185 | 6 | histImport | 0550-export.js |
| csvContext | 36206 | 6 | — | 0550-export.js |
| readContext | 36212 | 13 | — | 0550-export.js |
| mapSnapshot | 36225 | 1 | — | 0550-export.js |
| fitFormOk | 36230 | 1 | — | 0550-export.js |
| histArith | 36231 | 1 | — | 0550-export.js |
| histValueOk | 36232 | 1 | — | 0550-export.js |
| saysExact | 36235 | 1 | — | 0550-export.js |
| keptValueOk | 36236 | 1 | — | 0550-export.js |
| histDec | 36244 | 1 | — | 0550-export.js |
| histKindCell | 36252 | 1 | — | 0550-export.js |
| histValueCell | 36260 | 1 | — | 0550-export.js |
| histSolFits | 36263 | 9 | — | 0550-export.js |
| histValueFits | 36275 | 21 | — | 0550-export.js |
| histToolFromFile | 36300 | 15 | — | 0550-export.js |
| exprForm | 36319 | 1 | — | 0550-export.js |
| histKeyExpr | 36320 | 1 | — | 0550-export.js |
| histFromComma | 36322 | 7 | — | 0550-export.js |
| histFromFile | 36333 | 6 | — | 0550-export.js |
| histExprFromFile | 36342 | 4 | — | 0550-export.js |
| histMinute | 36348 | 1 | — | 0550-export.js |
| histFileSame | 36361 | 23 | — | 0550-export.js |
| histAnswerKey | 36387 | 6 | — | 0550-export.js |
| histSameLine | 36396 | 2 | — | 0550-export.js |
| renumberRead | 36402 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36417 | 6 | — | 0550-export.js |
| parseHistoryFile | 36424 | 94 | — | 0550-export.js |
| histCsvKey | 36543 | 1 | — | 0550-export.js |
| readHistoryFile | 36552 | 85 | histPinned | 0550-export.js |
| historyFileText | 36641 | 1 | — | 0550-export.js |
| exportHistory | 36644 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36675 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36680 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36688 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36698 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36704 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36713 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36731 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36761 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36784 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36791 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36828 | 7 | — | 0570-back-pause.js |
| resetKeys | 36839 | 5 | — | 0570-back-pause.js |
| resetSheet | 36844 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36869 | 12 | — | 0570-back-pause.js |
| undoReady | 36883 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36887 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36889 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36892 | 7 | — | 0570-back-pause.js |
| resetAll | 36899 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36929 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36938 | 23 | — | 0570-back-pause.js |
| defsOf | 36961 | 1 | — | 0570-back-pause.js |
| namesGone | 36963 | 10 | — | 0570-back-pause.js |
| putBackLater | 36976 | 7 | — | 0570-back-pause.js |
| lostSheet | 36985 | 10 | — | 0570-back-pause.js |
| resetUndo | 36995 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37056 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37065 | 4 | — | 0570-back-pause.js |
| plainObj | 37069 | 1 | — | 0570-back-pause.js |
| keptInner | 37071 | 1 | — | 0570-back-pause.js |
| nameOk | 37073 | 1 | — | 0570-back-pause.js |
| textOk | 37074 | 1 | — | 0570-back-pause.js |
| defVarOk | 37075 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37076 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37079 | 2 | — | 0570-back-pause.js |
| backupValue | 37082 | 57 | — | 0570-back-pause.js |
| backupCheck | 37142 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37191 | 4 | — | 0570-back-pause.js |
| utf8Size | 37216 | 10 | — | 0570-back-pause.js |
| megabytes | 37226 | 1 | — | 0570-back-pause.js |
| groupedInt | 37227 | 1 | — | 0570-back-pause.js |
| backupOver | 37229 | 35 | — | 0570-back-pause.js |
| backupData | 37265 | 24 | — | 0570-back-pause.js |
| backupExport | 37289 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37326 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37340 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37358 | 13 | — | 0570-back-pause.js |
| backupArrived | 37372 | 7 | — | 0570-back-pause.js |
| backupSheet | 37380 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37410 | 1 | — | 0570-back-pause.js |
| defineEach | 37412 | 13 | — | 0570-back-pause.js |
| backupApply | 37425 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37476 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37477 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37510 | 3 | — | 0580-boot.js |
| activeSkin | 37513 | 1 | — | 0580-boot.js |
| skinFace | 37515 | 6 | — | 0580-boot.js |
| openSettingAt | 37522 | 8 | — | 0580-boot.js |
| openThemes | 37531 | 5 | — | 0580-boot.js |
| closeSkinTip | 37541 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37542 | 21 | skinTip | 0580-boot.js |
| tellBars | 37566 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37576 | 7 | — | 0580-boot.js |
| addKeyHint | 37584 | 4 | — | 0580-boot.js |
| syncKeyHints | 37588 | 6 | — | 0580-boot.js |
| fitKeyHints | 37596 | 13 | — | 0580-boot.js |
| applyTheme | 37610 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37641 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37666 | 19 | — | 0580-boot.js |
| chooseLanguage | 37688 | 5 | — | 0580-boot.js |
| langAutoLabel | 37694 | 5 | — | 0580-boot.js |
| langAutoNote | 37699 | 1 | — | 0580-boot.js |
| setLanguage | 37700 | 25 | — | 0580-boot.js |
| boot | 37749 | 29 | — | 0580-boot.js |
| startupMark | 37783 | 8 | — | 0580-boot.js |
| startEngine | 37791 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
