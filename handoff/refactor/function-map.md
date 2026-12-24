# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,834、ページの関数の一番上の関数 1,699、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23713 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31771 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30802 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25129 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5467 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23457 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32527 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26571 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28621 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14220 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35280 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17177 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25784 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22542 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9344 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33585 | 189 | tools | 0480-tools-1.js |
| build3d | 19850 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21535 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20620 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17400 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22334 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11754 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30402 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26940 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33334 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16920 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17963 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4925 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16672 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14923 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11922 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28855 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11085 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27121 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8461 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27261 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30675 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12969 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37461 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5416 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5416 | 3 | 2 | commit, commitWork |
| skinTip | 37526 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5416 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12360 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12969 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36164 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28047 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35678 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5416 | 2 | 1 | commitWork |
| flashTimer | 5760 | 2 | 1 | flashRecorded |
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
| giacPairExact | 4900 | 12 | — | 0100-giac-1.js |
| casSigned | 4915 | 9 | — | 0100-giac-1.js |
| casTry | 4925 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5071 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5094 | 64 | — | 0100-giac-1.js |
| whyNone | 5159 | 6 | — | 0100-giac-1.js |
| topArgs | 5166 | 10 | — | 0100-giac-1.js |
| orderNote | 5178 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5181 | 1 | — | 0100-giac-1.js |
| engineForm | 5182 | 1 | — | 0100-giac-1.js |
| exactAgain | 5193 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5204 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5242 | 15 | — | 0100-giac-1.js |
| quantityName | 5257 | 1 | — | 0100-giac-1.js |
| dimText | 5259 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5271 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5276 | 25 | — | 0100-giac-1.js |
| showPreview | 5309 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5321 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5322 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5323 | 36 | — | 0100-giac-1.js |
| inchHint | 5362 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5373 | 1 | — | 0100-giac-1.js |
| symbolNote | 5376 | 21 | — | 0100-giac-1.js |
| inchNote | 5397 | 11 | — | 0100-giac-1.js |
| cutMessage | 5409 | 6 | — | 0100-giac-1.js |
| later | 5429 | 1 | — | 0100-giac-1.js |
| commit | 5444 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5464 | 3 | — | 0100-giac-1.js |
| commitWork | 5467 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5752 | 1 | — | 0100-giac-1.js |
| keptStale | 5753 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5757 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5761 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5771 | 12 | — | 0100-giac-1.js |
| keepLine | 5783 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5824 | 20 | — | 0100-giac-1.js |
| releaseKept | 5846 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5878 | 1 | — | 0100-giac-1.js |
| keptCut | 5885 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5936 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5961 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5989 | 16 | — | 0100-giac-1.js |
| definitionMade | 6005 | 26 | — | 0100-giac-1.js |
| setInput | 6031 | 12 | — | 0100-giac-1.js |
| hasAns | 6049 | 1 | — | 0110-giac-2.js |
| ansResolved | 6050 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6071 | 7 | — | 0110-giac-2.js |
| announce | 6103 | 7 | — | 0110-giac-2.js |
| formBoxes | 6136 | 1 | — | 0110-giac-2.js |
| cfRow | 6138 | 1 | — | 0110-giac-2.js |
| cfCol | 6139 | 1 | — | 0110-giac-2.js |
| cfOp | 6140 | 1 | — | 0110-giac-2.js |
| cfBig | 6141 | 1 | — | 0110-giac-2.js |
| cfT | 6142 | 1 | — | 0110-giac-2.js |
| cfLbl | 6143 | 1 | — | 0110-giac-2.js |
| textWidth | 6243 | 1 | — | 0110-giac-2.js |
| cfTeX | 6245 | 1 | — | 0110-giac-2.js |
| renderTeX | 6246 | 4 | — | 0110-giac-2.js |
| scanBox | 6254 | 11 | — | 0110-giac-2.js |
| boxText | 6266 | 5 | — | 0110-giac-2.js |
| asUnknown | 6274 | 5 | — | 0110-giac-2.js |
| formUnknown | 6282 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6284 | 9 | — | 0110-giac-2.js |
| formVar | 6294 | 5 | — | 0110-giac-2.js |
| formValue | 6299 | 10 | — | 0110-giac-2.js |
| eqNames | 6310 | 4 | — | 0110-giac-2.js |
| countEq | 6314 | 1 | — | 0110-giac-2.js |
| formProblems | 6316 | 36 | — | 0110-giac-2.js |
| formMissing | 6353 | 9 | — | 0110-giac-2.js |
| openForm | 6363 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6486 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6548 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6572 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6622 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6626 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6661 | 7 | — | 0110-giac-2.js |
| showCellPos | 6668 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6673 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6702 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6712 | 1 | — | 0110-giac-2.js |
| buildEquations | 6713 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6747 | 2 | — | 0110-giac-2.js |
| removeEquation | 6749 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6760 | 6 | — | 0110-giac-2.js |
| eqSide | 6767 | 5 | — | 0110-giac-2.js |
| solveExpr | 6772 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6786 | 4 | — | 0110-giac-2.js |
| closeForm | 6790 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6802 | 4 | — | 0110-giac-2.js |
| focusBox | 6809 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6818 | 11 | — | 0110-giac-2.js |
| formEnter | 6832 | 17 | — | 0110-giac-2.js |
| formChanged | 6849 | 68 | — | 0110-giac-2.js |
| revealResult | 6921 | 14 | — | 0110-giac-2.js |
| formInsert | 6936 | 17 | — | 0110-giac-2.js |
| formCalculate | 6953 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6986 | 8 | — | 0110-giac-2.js |
| formRestore | 6994 | 8 | — | 0110-giac-2.js |
| formRemember | 7003 | 19 | — | 0110-giac-2.js |
| keepDraft | 7025 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7030 | 5 | — | 0110-giac-2.js |
| formStep | 7036 | 14 | — | 0110-giac-2.js |
| formClear | 7050 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7061 | 23 | — | 0110-giac-2.js |
| matrixCells | 7085 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7095 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7108 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7125 | 11 | — | 0110-giac-2.js |
| pasteValue | 7138 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7146 | 10 | — | 0110-giac-2.js |
| pastedValues | 7157 | 12 | — | 0110-giac-2.js |
| pasteText | 7171 | 6 | — | 0110-giac-2.js |
| clipApi | 7180 | 1 | — | 0110-giac-2.js |
| clipShow | 7183 | 4 | — | 0110-giac-2.js |
| clipLook | 7187 | 8 | — | 0110-giac-2.js |
| clipPaste | 7195 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7208 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7275 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7284 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7313 | 27 | — | 0110-giac-2.js |
| parseBlock | 7340 | 17 | — | 0110-giac-2.js |
| formPaste | 7357 | 42 | — | 0110-giac-2.js |
| splitTop | 7401 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7412 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7455 | 9 | — | 0110-giac-2.js |
| hasX | 7470 | 1 | — | 0110-giac-2.js |
| r6 | 7471 | 1 | — | 0110-giac-2.js |
| eqVars | 7472 | 4 | — | 0110-giac-2.js |
| formGraphable | 7476 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7496 | 12 | — | 0110-giac-2.js |
| around | 7508 | 1 | — | 0110-giac-2.js |
| pairText | 7509 | 1 | — | 0110-giac-2.js |
| formGraph | 7510 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7594 | 11 | — | 0120-giac-3.js |
| plotSystem | 7606 | 15 | — | 0120-giac-3.js |
| matrixRows | 7632 | 15 | — | 0120-giac-3.js |
| graphRoute | 7647 | 39 | — | 0120-giac-3.js |
| graphOf | 7686 | 23 | — | 0120-giac-3.js |
| graphLabel | 7710 | 2 | — | 0120-giac-3.js |
| plottable | 7717 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7726 | 1 | — | 0120-giac-3.js |
| beforeClose | 7728 | 4 | — | 0120-giac-3.js |
| selectBox | 7734 | 17 | — | 0120-giac-3.js |
| firstPart | 7753 | 1 | — | 0120-giac-3.js |
| referenceParts | 7767 | 1 | — | 0120-giac-3.js |
| referenceText | 7768 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7769 | 1 | — | 0120-giac-3.js |
| lineRefs | 7771 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7772 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7799 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7820 | 22 | — | 0120-giac-3.js |
| putAns | 7846 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7857 | 1 | — | 0120-giac-3.js |
| isOwnName | 7868 | 1 | — | 0120-giac-3.js |
| ansApart | 7869 | 1 | — | 0120-giac-3.js |
| ansFixed | 7870 | 12 | — | 0120-giac-3.js |
| ansNot | 7882 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7896 | 1 | — | 0120-giac-3.js |
| hasConstant | 7929 | 4 | — | 0120-giac-3.js |
| rowValue | 7934 | 9 | — | 0120-giac-3.js |
| insertText | 7946 | 1 | — | 0120-giac-3.js |
| wrapValue | 7947 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7950 | 7 | — | 0120-giac-3.js |
| roundHowText | 7958 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7964 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7970 | 1 | — | 0120-giac-3.js |
| sureZeros | 7975 | 5 | — | 0120-giac-3.js |
| farFrom | 7981 | 8 | — | 0120-giac-3.js |
| halfUlp | 7990 | 1 | — | 0120-giac-3.js |
| keptValue | 7998 | 9 | — | 0120-giac-3.js |
| applyUnc | 8009 | 1 | — | 0120-giac-3.js |
| settlePM | 8014 | 1 | — | 0120-giac-3.js |
| settleUnc | 8019 | 23 | — | 0120-giac-3.js |
| pmRight | 8059 | 1 | — | 0120-giac-3.js |
| lossKind | 8060 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8075 | 1 | — | 0120-giac-3.js |
| lossFound | 8079 | 18 | — | 0120-giac-3.js |
| settleLoss | 8099 | 35 | — | 0120-giac-3.js |
| lossPreview | 8136 | 6 | — | 0120-giac-3.js |
| decParts | 8144 | 1 | — | 0120-giac-3.js |
| sigDigits | 8146 | 1 | — | 0120-giac-3.js |
| roundSig | 8148 | 1 | — | 0120-giac-3.js |
| decAgree | 8150 | 1 | — | 0120-giac-3.js |
| curPrecision | 8152 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8156 | 1 | — | 0120-giac-3.js |
| ansBack | 8172 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8190 | 1 | — | 0120-giac-3.js |
| bigGet | 8196 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8199 | 1 | — | 0120-giac-3.js |
| bigTried | 8200 | 1 | — | 0120-giac-3.js |
| hpGet | 8201 | 1 | — | 0120-giac-3.js |
| selUnc | 8205 | 5 | — | 0120-giac-3.js |
| lineUsable | 8211 | 1 | — | 0120-giac-3.js |
| refApprox | 8213 | 7 | — | 0120-giac-3.js |
| refineRefs | 8224 | 36 | — | 0120-giac-3.js |
| askExact | 8266 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8274 | 10 | — | 0120-giac-3.js |
| knowSure | 8286 | 26 | — | 0120-giac-3.js |
| sureRefs | 8313 | 6 | — | 0120-giac-3.js |
| lineAgain | 8324 | 1 | — | 0120-giac-3.js |
| ungrouped | 8325 | 1 | — | 0120-giac-3.js |
| bigExact | 8326 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8367 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8379 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8385 | 4 | — | 0120-giac-3.js |
| insertResult | 8390 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8428 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8437 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8439 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8445 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8446 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8454 | 1 | — | 0120-giac-3.js |
| renderHistory | 8462 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8501 | 4 | — | 0120-giac-3.js |
| drawOlder | 8505 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8520 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8524 | 12 | — | 0120-giac-3.js |
| historyItem | 8537 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8600 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8626 | 16 | — | 0120-giac-3.js |
| oneItems | 8649 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8650 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8651 | 11 | — | 0120-giac-3.js |
| oneLines | 8662 | 14 | — | 0120-giac-3.js |
| edgeFade | 8678 | 6 | — | 0120-giac-3.js |
| fadeSel | 8688 | 1 | — | 0120-giac-3.js |
| fadesIn | 8689 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8702 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8714 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8745 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8797 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8798 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8806 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8841 | 1 | — | 0120-giac-3.js |
| historyMenu | 8842 | 93 | — | 0120-giac-3.js |
| functionOfX | 8938 | 8 | — | 0120-giac-3.js |
| outerParens | 8947 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8966 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9025 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9035 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9045 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9058 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9062 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9074 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9076 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9089 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9092 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9112 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9118 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9119 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9126 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9156 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9157 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9161 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9179 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9297 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9344 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9535 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9597 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9632 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9653 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10767 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10781 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10784 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10790 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10791 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10808 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10812 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10813 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10825 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10835 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10897 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10937 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11069 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11111 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11118 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11119 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11131 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11132 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11133 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11134 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11140 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11166 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11177 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11191 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11257 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11299 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11308 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11317 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11326 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11336 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11352 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11361 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11377 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11382 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11394 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11395 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11397 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11400 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11406 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11419 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11420 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11422 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11429 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11447 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11458 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11463 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11477 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11493 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11500 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11508 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11509 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11558 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11560 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11604 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11622 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11630 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11651 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11652 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11665 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11681 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11715 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11729 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11736 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11737 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11749 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11754 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11914 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11924 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11942 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11951 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11972 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11978 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11999 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12005 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12015 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12030 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12062 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12067 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12106 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12136 | 4 | — | 0150-a-line-of-the.js |
| layers | 12140 | 17 | — | 0150-a-line-of-the.js |
| panel | 12159 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12204 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12279 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12287 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12304 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12361 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12366 | 14 | — | 0160-examples.js |
| runStarter | 12380 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12390 | 1 | — | 0160-examples.js |
| useExample | 12532 | 5 | — | 0160-examples.js |
| openExamples | 12537 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12571 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12611 | 7 | — | 0170-catalogs.js |
| catName | 12655 | 1 | — | 0170-catalogs.js |
| openCatalog | 12808 | 68 | — | 0170-catalogs.js |
| localName | 12881 | 8 | — | 0170-catalogs.js |
| catalogRow | 12889 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12929 | 6 | — | 0170-catalogs.js |
| argSep | 12937 | 1 | — | 0170-catalogs.js |
| syntaxText | 12938 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12949 | 4 | — | 0170-catalogs.js |
| useItem | 12953 | 5 | — | 0170-catalogs.js |
| unitText | 12995 | 5 | — | 0170-catalogs.js |
| loadSugData | 13000 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13007 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13035 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13051 | 15 | — | 0170-catalogs.js |
| unitsIn | 13068 | 14 | — | 0170-catalogs.js |
| unitNote | 13082 | 1 | — | 0170-catalogs.js |
| conversionChips | 13121 | 13 | — | 0170-catalogs.js |
| nameChips | 13136 | 40 | — | 0170-catalogs.js |
| unitCategory | 13177 | 4 | — | 0170-catalogs.js |
| showSuggest | 13181 | 11 | — | 0170-catalogs.js |
| applySuggest | 13193 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13220 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13262 | 62 | — | 0170-catalogs.js |
| argContext | 13330 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13348 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13385 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13417 | 1 | — | 0180-plot.js |
| topParts | 13419 | 12 | — | 0180-plot.js |
| topEquals | 13432 | 9 | — | 0180-plot.js |
| polarText | 13442 | 1 | — | 0180-plot.js |
| lineItems | 13444 | 28 | — | 0180-plot.js |
| equal2dKey | 13476 | 1 | — | 0180-plot.js |
| equal2dFor | 13477 | 9 | — | 0180-plot.js |
| plotItems | 13486 | 7 | — | 0180-plot.js |
| itemDefines | 13496 | 1 | — | 0180-plot.js |
| boxKind | 13511 | 1 | — | 0180-plot.js |
| tRange | 13513 | 1 | — | 0180-plot.js |
| sampleCurve | 13515 | 28 | — | 0180-plot.js |
| marchCells | 13545 | 48 | — | 0180-plot.js |
| gridAxis | 13593 | 1 | — | 0180-plot.js |
| computeImplicit | 13595 | 50 | — | 0180-plot.js |
| implicitWindow | 13646 | 8 | — | 0180-plot.js |
| shownExpr | 13657 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13669 | 1 | — | 0190-sliders.js |
| fkLetters | 13672 | 4 | — | 0190-sliders.js |
| sliderLetters | 13676 | 10 | — | 0190-sliders.js |
| withSliders | 13687 | 4 | — | 0190-sliders.js |
| sliderOf | 13694 | 9 | — | 0190-sliders.js |
| sliderSet | 13703 | 5 | — | 0190-sliders.js |
| sliderValues | 13708 | 5 | — | 0190-sliders.js |
| sliderShown | 13713 | 1 | — | 0190-sliders.js |
| sliderBox | 13716 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13844 | 22 | — | 0190-sliders.js |
| sliderGif | 13868 | 39 | — | 0190-sliders.js |
| frameWithBand | 13908 | 12 | — | 0190-sliders.js |
| closedCurve | 13922 | 6 | — | 0190-sliders.js |
| selfCrossings | 13934 | 35 | — | 0190-sliders.js |
| crossesItself | 13969 | 38 | — | 0190-sliders.js |
| polarCover | 14016 | 40 | — | 0190-sliders.js |
| overlapShare | 14056 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14096 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14127 | 1 | — | 0190-sliders.js |
| curveValue | 14128 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14146 | 23 | — | 0190-sliders.js |
| computeCurves | 14169 | 12 | — | 0190-sliders.js |
| curvesBox | 14182 | 8 | — | 0190-sliders.js |
| drawCurves | 14190 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14210 | 10 | — | 0190-sliders.js |
| openPlot | 14220 | 212 | — | 0190-sliders.js |
| openPlotWith | 14440 | 30 | — | 0190-sliders.js |
| askEngine | 14475 | 4 | — | 0190-sliders.js |
| askNumber | 14484 | 4 | — | 0190-sliders.js |
| askText | 14490 | 1 | — | 0190-sliders.js |
| withoutC | 14494 | 8 | — | 0190-sliders.js |
| applyPending | 14503 | 45 | — | 0190-sliders.js |
| compute | 14548 | 98 | — | 0190-sliders.js |
| autoView | 14646 | 50 | — | 0190-sliders.js |
| ctlRoom | 14697 | 4 | — | 0190-sliders.js |
| withoutRoom | 14702 | 5 | — | 0190-sliders.js |
| gifRoom | 14708 | 5 | — | 0190-sliders.js |
| niceStep | 14713 | 6 | — | 0190-sliders.js |
| fmt | 14720 | 7 | — | 0190-sliders.js |
| gridValues | 14729 | 8 | — | 0190-sliders.js |
| viewOk | 14738 | 4 | — | 0190-sliders.js |
| draw | 14742 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14853 | 27 | — | 0190-sliders.js |
| shortValue | 14882 | 10 | — | 0190-sliders.js |
| zoom | 14892 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14923 | 134 | — | 0190-sliders.js |
| showPoint | 15057 | 22 | — | 0190-sliders.js |
| setItems | 15080 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15112 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15160 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15161 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15166 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15182 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15186 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15187 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15202 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15231 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15241 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15262 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15314 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15318 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15321 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15325 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15336 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15347 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15357 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15383 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15399 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15420 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15427 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15434 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15453 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15471 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15473 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15486 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15515 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15520 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15533 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15543 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15563 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15586 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15592 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15599 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15618 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15649 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15661 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15674 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15676 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15681 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15687 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15688 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15690 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15691 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15698 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15709 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15737 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15805 | 62 | — | 0230-area.js |
| syncAreaBox | 15868 | 8 | — | 0230-area.js |
| setAreaOpen | 15878 | 11 | — | 0230-area.js |
| revToggled | 15891 | 11 | — | 0230-area.js |
| revFailed | 15910 | 6 | — | 0230-area.js |
| revLit | 15916 | 1 | — | 0230-area.js |
| revTo3d | 15917 | 25 | — | 0230-area.js |
| revHint | 15944 | 13 | — | 0230-area.js |
| revReady | 15959 | 7 | — | 0230-area.js |
| buildShapes | 15970 | 27 | — | 0230-area.js |
| buildShapes2d | 15997 | 1 | — | 0230-area.js |
| drawShape2d | 16000 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16012 | 23 | — | 0230-area.js |
| areaG | 16035 | 1 | — | 0230-area.js |
| areaTyped | 16039 | 1 | — | 0230-area.js |
| areaPairChanged | 16040 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16112 | 16 | — | 0230-area.js |
| findCrossings | 16132 | 35 | — | 0230-area.js |
| crossingsOver | 16170 | 12 | — | 0230-area.js |
| niceNumber | 16184 | 14 | — | 0230-area.js |
| short | 16198 | 1 | — | 0230-area.js |
| splitRoots | 16200 | 8 | — | 0230-area.js |
| computeArea | 16211 | 11 | — | 0230-area.js |
| areaNotDrawn | 16223 | 10 | — | 0230-area.js |
| areaKey | 16234 | 4 | — | 0230-area.js |
| showAreaMode | 16238 | 7 | — | 0230-area.js |
| setAreaMode | 16245 | 11 | — | 0230-area.js |
| revealArea | 16257 | 9 | — | 0230-area.js |
| computeAreaOnly | 16267 | 75 | — | 0230-area.js |
| seriesY | 16344 | 11 | — | 0230-area.js |
| drawArea | 16355 | 88 | — | 0230-area.js |
| fmtK | 16444 | 5 | — | 0230-area.js |
| revState | 16450 | 4 | — | 0230-area.js |
| revUndoable | 16454 | 12 | — | 0230-area.js |
| revRestore | 16466 | 7 | — | 0230-area.js |
| revOpen | 16474 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16493 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16494 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16496 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16501 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16513 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16516 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16531 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16565 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16572 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16580 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16601 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16611 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16615 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16670 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16672 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16810 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16837 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16920 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17066 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17098 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17111 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17127 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17128 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17130 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17142 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17155 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17162 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17166 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17177 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17383 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17400 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17565 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17583 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17586 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17610 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17630 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17637 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17662 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17675 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17741 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17854 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17889 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17902 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17932 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17954 | 1 | — | 0260-volume.js |
| shapeTo3d | 17956 | 7 | — | 0260-volume.js |
| buildVolume3d | 17963 | 143 | — | 0260-volume.js |
| volumeAuto | 18108 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18120 | 6 | — | 0260-volume.js |
| drawSphere | 18128 | 26 | — | 0260-volume.js |
| clearVolume | 18155 | 8 | — | 0260-volume.js |
| setVolumeShade | 18165 | 15 | — | 0260-volume.js |
| solidNow | 18188 | 7 | — | 0260-volume.js |
| showSolidValues | 18195 | 17 | — | 0260-volume.js |
| solidRefresh | 18213 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18218 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18225 | 30 | — | 0260-volume.js |
| volumeSetup | 18256 | 10 | — | 0260-volume.js |
| realRegion | 18276 | 10 | — | 0260-volume.js |
| findRealRegion | 18286 | 58 | — | 0260-volume.js |
| signChanges | 18345 | 9 | — | 0260-volume.js |
| polar | 18354 | 1 | — | 0260-volume.js |
| regionExpr | 18357 | 6 | — | 0260-volume.js |
| regionNumeric | 18365 | 10 | — | 0260-volume.js |
| regionDigits | 18376 | 1 | — | 0260-volume.js |
| regionExact | 18382 | 1 | — | 0260-volume.js |
| regionIntegral | 18385 | 9 | — | 0260-volume.js |
| aboutValue | 18395 | 1 | — | 0260-volume.js |
| computeVolume | 18398 | 32 | — | 0260-volume.js |
| encOffer | 18433 | 9 | — | 0260-volume.js |
| computeSurface | 18444 | 64 | — | 0260-volume.js |
| encD | 18531 | 1 | — | 0260-volume.js |
| encGrid | 18533 | 5 | — | 0260-volume.js |
| encParts | 18539 | 22 | — | 0260-volume.js |
| encEdge | 18563 | 14 | — | 0260-volume.js |
| nearSimples | 18578 | 12 | — | 0260-volume.js |
| nearSimple | 18590 | 1 | — | 0260-volume.js |
| shiftSq | 18592 | 1 | — | 0260-volume.js |
| encValues | 18594 | 1 | — | 0260-volume.js |
| encRound | 18596 | 39 | — | 0260-volume.js |
| encRect | 18637 | 33 | — | 0260-volume.js |
| encSum | 18672 | 28 | — | 0260-volume.js |
| encNumeric | 18702 | 6 | — | 0260-volume.js |
| encText | 18709 | 12 | — | 0260-volume.js |
| encExpr | 18723 | 13 | — | 0260-volume.js |
| encIntegral | 18738 | 20 | — | 0260-volume.js |
| encRegion | 18761 | 34 | — | 0260-volume.js |
| computeEnclosed | 18796 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18886 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18887 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18900 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18912 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18933 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18935 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19035 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19108 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19125 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19125 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19127 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19134 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19149 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19157 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19163 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19197 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19207 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19219 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19303 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19309 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19318 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19397 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19399 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19408 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19433 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19464 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19530 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19550 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19563 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19574 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19575 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19581 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19639 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19640 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19640 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19641 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19642 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19643 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19644 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19681 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19695 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19696 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19702 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19726 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19735 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19770 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19777 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19780 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19787 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19805 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19811 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19837 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19844 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19849 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19850 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20038 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20051 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20101 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20109 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20125 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20159 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20177 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20178 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20185 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20191 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20203 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20208 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20223 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20242 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20263 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20313 | 10 | — | 0290-3d-plot-1.js |
| labText | 20324 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20327 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20328 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20339 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20354 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20359 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20378 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20393 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20422 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20424 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20426 | 1 | — | 0290-3d-plot-1.js |
| digits | 20428 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20438 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20442 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20449 | 29 | — | 0290-3d-plot-1.js |
| digText | 20479 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20488 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20490 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20492 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20496 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20508 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20588 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20597 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20613 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20620 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20793 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20820 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20849 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20870 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20882 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20895 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20908 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20966 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20969 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20998 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21076 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21107 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21148 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21193 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21200 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21206 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21215 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21220 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21226 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21227 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21228 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21232 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21233 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21234 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21242 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21294 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21318 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21375 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21405 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21438 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21462 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21469 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21528 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21535 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21746 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21765 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21808 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21811 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21812 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21814 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21818 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21824 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21939 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21988 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22008 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22143 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22156 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22213 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22334 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22499 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22542 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22743 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22764 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22766 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22777 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22796 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22827 | 1 | — | 0310-3d-plot-3.js |
| pp | 22829 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22832 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22839 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22849 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22856 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22894 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22934 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22942 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22949 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22979 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22981 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22988 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23005 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23019 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23094 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23209 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23279 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23308 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23361 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23386 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23445 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23457 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23709 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23713 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24500 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24513 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24534 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24565 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24785 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24786 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24788 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24797 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24798 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24800 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24803 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24804 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24810 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24821 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24822 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24835 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24868 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24882 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24902 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24925 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24949 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24969 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24986 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 24991 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24997 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25011 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25012 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25029 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25055 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25066 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25090 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25103 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25129 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25669 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25675 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25677 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25696 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25754 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25758 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25764 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25772 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25784 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 25986 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26048 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26051 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26054 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26055 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26056 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26082 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26089 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26101 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26110 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26130 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26153 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26159 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26163 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26182 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26220 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26264 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26298 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26300 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26301 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26307 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26309 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26321 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26334 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26346 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26357 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26376 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26389 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26411 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26418 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26430 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26435 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26480 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26508 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26523 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26571 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26791 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26816 | 14 | — | 0380-user-definitions.js |
| noteNames | 26831 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26850 | 8 | — | 0380-user-definitions.js |
| noArgument | 26859 | 1 | — | 0380-user-definitions.js |
| savedForm | 26861 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26866 | 30 | — | 0380-user-definitions.js |
| renameDef | 26900 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26911 | 5 | — | 0380-user-definitions.js |
| defsNow | 26917 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26923 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26939 | 1 | — | 0380-user-definitions.js |
| openDefs | 26940 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27095 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27103 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27122 | 9 | — | 0390-exchange-rates.js |
| openRates | 27142 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27177 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27187 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27188 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27197 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27208 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27218 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27262 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27283 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27295 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27308 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27321 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27322 | 28 | — | 0400-history-search-selection.js |
| selKey | 27355 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27356 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27380 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27405 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27413 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27442 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27450 | 12 | — | 0400-history-search-selection.js |
| selMore | 27462 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27535 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27540 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27552 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27553 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27569 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27578 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27604 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27630 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27644 | 7 | — | 0410-memory-keys.js |
| showMemory | 27651 | 10 | — | 0410-memory-keys.js |
| memOp | 27667 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27685 | 3 | — | 0410-memory-keys.js |
| memAdd | 27690 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27759 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27776 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27781 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27798 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27808 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27814 | 5 | — | 0420-what-is-new.js |
| closeNews | 27821 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27822 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27878 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27901 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27902 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27905 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27916 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27918 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27947 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27957 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27962 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27971 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28021 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28023 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28039 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28048 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28057 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28075 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28097 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28115 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28124 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28141 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28144 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28150 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28159 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28169 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28180 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28205 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28209 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28216 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28237 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28238 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28252 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28258 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28264 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28279 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28383 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28390 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28418 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28424 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28433 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28440 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28447 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28449 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28455 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28460 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28465 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28466 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28467 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28476 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28481 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28492 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28499 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28523 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28526 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28543 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28574 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28581 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28584 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28587 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28591 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28602 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28621 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28840 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28858 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28860 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28868 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28871 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28880 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28887 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28894 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28922 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28923 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28927 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28939 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28953 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29015 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29048 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29136 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29149 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29186 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29188 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29190 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29193 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29200 | 1 | — | 0440-everyday-calculations.js |
| grown | 29203 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29205 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29284 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29286 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29325 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29332 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29334 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29335 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29337 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29337 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29339 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29341 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29344 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29348 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29348 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29350 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29351 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29354 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29356 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29369 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29373 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29374 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29378 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29437 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29447 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29457 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29555 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29629 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29678 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29755 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29795 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29801 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29859 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29866 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29868 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29889 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29892 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29896 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29942 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29957 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29961 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29967 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29973 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30022 | 4 | — | 0450-conversion.js |
| fuelTo | 30026 | 1 | — | 0450-conversion.js |
| fuelFrom | 30027 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30030 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30049 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30051 | 5 | — | 0460-statistics-1.js |
| statNum | 30057 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30072 | 5 | — | 0460-statistics-1.js |
| statVal | 30081 | 4 | — | 0460-statistics-1.js |
| statPlain | 30093 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30104 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30116 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30128 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30141 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30148 | 4 | — | 0460-statistics-1.js |
| statMedian | 30158 | 1 | — | 0460-statistics-1.js |
| statSum | 30162 | 5 | — | 0460-statistics-1.js |
| statOne | 30168 | 17 | — | 0460-statistics-1.js |
| allSame | 30188 | 1 | — | 0460-statistics-1.js |
| statLine | 30191 | 17 | — | 0460-statistics-1.js |
| statR2 | 30210 | 10 | — | 0460-statistics-1.js |
| statModels | 30221 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30338 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30351 | 21 | — | 0460-statistics-1.js |
| slipKey | 30400 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30402 | 155 | — | 0460-statistics-1.js |
| importDecode | 30572 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30589 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30610 | 7 | — | 0460-statistics-1.js |
| importParse | 30618 | 33 | — | 0460-statistics-1.js |
| importFailText | 30651 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30662 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30677 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30752 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30776 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30782 | 2 | — | 0460-statistics-1.js |
| noteWord | 30786 | 1 | — | 0460-statistics-1.js |
| noteUses | 30788 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30802 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31476 | 9 | — | 0460-statistics-1.js |
| DISTS | 31486 | 7 | — | 0460-statistics-1.js |
| distCheck | 31495 | 7 | — | 0460-statistics-1.js |
| distPdf | 31503 | 14 | — | 0460-statistics-1.js |
| distMoments | 31538 | 7 | — | 0470-statistics-2.js |
| distRange | 31545 | 8 | — | 0470-statistics-2.js |
| distExpr | 31559 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31576 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31619 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31647 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31663 | 8 | — | 0470-statistics-2.js |
| tickNum | 31671 | 1 | — | 0470-statistics-2.js |
| binStep | 31675 | 10 | — | 0470-statistics-2.js |
| statPoly | 31686 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31707 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31709 | 1 | — | 0470-statistics-2.js |
| statsNow | 31715 | 1 | — | 0470-statistics-2.js |
| statsWith | 31722 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31734 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31757 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31771 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32513 | 5 | — | 0470-statistics-2.js |
| convertPane | 32520 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32527 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32957 | 1 | — | 0480-tools-1.js |
| toolMatches | 32958 | 6 | — | 0480-tools-1.js |
| toolTexts | 32969 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32982 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32991 | 4 | — | 0480-tools-1.js |
| toolMoment | 33000 | 1 | — | 0480-tools-1.js |
| toolCopy | 33001 | 1 | — | 0480-tools-1.js |
| toolKeep | 33002 | 1 | — | 0480-tools-1.js |
| toolMemo | 33004 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33005 | 1 | — | 0480-tools-1.js |
| itApi | 33006 | 8 | — | 0480-tools-1.js |
| loadCAD | 33015 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33021 | 4 | — | 0480-tools-1.js |
| cadApi | 33025 | 12 | — | 0480-tools-1.js |
| openCAD | 33037 | 4 | — | 0480-tools-1.js |
| pickCad | 33043 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33068 | 8 | — | 0480-tools-1.js |
| cadArrived | 33076 | 26 | — | 0480-tools-1.js |
| loadAR | 33103 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33106 | 4 | — | 0480-tools-1.js |
| arApi | 33112 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33119 | 3 | — | 0480-tools-1.js |
| loadTech | 33125 | 4 | — | 0480-tools-1.js |
| jsonOf | 33129 | 1 | — | 0480-tools-1.js |
| techApi | 33130 | 23 | — | 0480-tools-1.js |
| openTech | 33153 | 3 | — | 0480-tools-1.js |
| openToolLine | 33157 | 1 | — | 0480-tools-1.js |
| itKindOf | 33162 | 15 | — | 0480-tools-1.js |
| itWork | 33177 | 4 | — | 0480-tools-1.js |
| itPreview | 33182 | 8 | — | 0480-tools-1.js |
| itCommit | 33191 | 11 | — | 0480-tools-1.js |
| updateItBand | 33205 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33221 | 3 | — | 0480-tools-1.js |
| useTool | 33224 | 11 | — | 0480-tools-1.js |
| toolRow | 33235 | 5 | — | 0480-tools-1.js |
| openTools | 33240 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33306 | 2 | — | 0480-tools-1.js |
| PV | 33309 | 23 | — | 0480-tools-1.js |
| PHYS | 33334 | 144 | — | 0480-tools-1.js |
| sigDigits | 33479 | 8 | — | 0480-tools-1.js |
| sigRound | 33489 | 13 | — | 0480-tools-1.js |
| unitShow | 33503 | 1 | — | 0480-tools-1.js |
| supNum | 33504 | 1 | — | 0480-tools-1.js |
| unitDim | 33507 | 8 | — | 0480-tools-1.js |
| closedExpr | 33518 | 1 | — | 0480-tools-1.js |
| physValue | 33519 | 16 | — | 0480-tools-1.js |
| physParse | 33536 | 6 | — | 0480-tools-1.js |
| physSolve | 33543 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33585 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 33782 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33783 | 1 | — | 0480-tools-1.js |
| prRng | 33786 | 5 | — | 0480-tools-1.js |
| prGcd | 33791 | 1 | — | 0480-tools-1.js |
| prQ | 33792 | 1 | — | 0480-tools-1.js |
| prQtext | 33793 | 1 | — | 0480-tools-1.js |
| prPoly | 33796 | 9 | — | 0480-tools-1.js |
| prMake | 33806 | 75 | — | 0480-tools-1.js |
| prSteps | 33882 | 1 | — | 0480-tools-1.js |
| prAsk | 33883 | 6 | — | 0480-tools-1.js |
| prAnswer | 33890 | 8 | — | 0480-tools-1.js |
| prParts | 33899 | 7 | — | 0480-tools-1.js |
| prJudge | 33907 | 23 | — | 0480-tools-1.js |
| prHint | 33931 | 11 | — | 0480-tools-1.js |
| prRedo | 33942 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33943 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33944 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33948 | 2 | — | 0480-tools-1.js |
| prIsIT | 33950 | 1 | — | 0480-tools-1.js |
| prSub | 33951 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33952 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33953 | 76 | — | 0480-tools-1.js |
| prAskIT | 34029 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34055 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34067 | 18 | — | 0480-tools-1.js |
| prHintIT | 34086 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34114 | 32 | — | 0480-tools-1.js |
| itGoName | 34262 | 6 | — | 0490-tools-2.js |
| itGo | 34268 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34273 | 23 | — | 0490-tools-2.js |
| openITIndex | 34296 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34310 | 13 | — | 0490-tools-2.js |
| prPrint | 34323 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34333 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34443 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34527 | 1 | — | 0490-tools-2.js |
| cardOf | 34536 | 1 | — | 0490-tools-2.js |
| levelName | 34537 | 1 | — | 0490-tools-2.js |
| openLearn | 34538 | 30 | — | 0490-tools-2.js |
| cardGraph | 34569 | 37 | — | 0490-tools-2.js |
| cardExample | 34610 | 18 | — | 0490-tools-2.js |
| cardSection | 34628 | 1 | — | 0490-tools-2.js |
| symLearned | 34645 | 1 | — | 0490-tools-2.js |
| symDictInto | 34646 | 25 | — | 0490-tools-2.js |
| symExample | 34675 | 7 | — | 0490-tools-2.js |
| symSlider | 34683 | 28 | — | 0490-tools-2.js |
| openSymCard | 34712 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34739 | 33 | — | 0490-tools-2.js |
| openCard | 34773 | 34 | — | 0490-tools-2.js |
| autoArgs | 34808 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34809 | 27 | — | 0490-tools-2.js |
| keyWhere | 34840 | 8 | — | 0490-tools-2.js |
| howShown | 34848 | 1 | — | 0490-tools-2.js |
| howGo | 34849 | 1 | — | 0490-tools-2.js |
| howRow | 34850 | 9 | — | 0490-tools-2.js |
| cardForLine | 34860 | 24 | — | 0490-tools-2.js |
| cardKeys | 34885 | 1 | — | 0490-tools-2.js |
| cardHow | 34890 | 7 | — | 0490-tools-2.js |
| lsE | 34898 | 1 | — | 0490-tools-2.js |
| lsS | 34899 | 1 | — | 0490-tools-2.js |
| ownText | 34901 | 1 | — | 0490-tools-2.js |
| lessonFill | 34912 | 10 | — | 0490-tools-2.js |
| prHow | 34924 | 1 | — | 0490-tools-2.js |
| unitSheet | 34927 | 10 | — | 0490-tools-2.js |
| newestLine | 34940 | 1 | — | 0490-tools-2.js |
| openToolId | 34941 | 1 | — | 0490-tools-2.js |
| open3dTry | 34942 | 7 | — | 0490-tools-2.js |
| needLine | 34949 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34950 | 36 | — | 0490-tools-2.js |
| openAppCard | 34986 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35005 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35010 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35018 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35030 | 8 | — | 0500-lists.js |
| openLists | 35038 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35062 | 2 | — | 0510-result-actions.js |
| copyActs | 35064 | 1 | — | 0510-result-actions.js |
| valueSheet | 35065 | 6 | — | 0510-result-actions.js |
| resultSheet | 35079 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35092 | 7 | — | 0510-result-actions.js |
| keepResult | 35106 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35280 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35488 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35530 | 1 | — | 0520-settings.js |
| updateChips | 35531 | 12 | — | 0520-settings.js |
| fitBar | 35551 | 6 | — | 0520-settings.js |
| fitEntry | 35576 | 27 | — | 0520-settings.js |
| fieldInSight | 35605 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35615 | 10 | — | 0520-settings.js |
| precisionOther | 35626 | 6 | — | 0520-settings.js |
| cycle | 35632 | 7 | — | 0520-settings.js |
| quickNow | 35643 | 1 | — | 0520-settings.js |
| quickSheet | 35644 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35666 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35688 | 5 | — | 0530-about.js |
| shareApp | 35694 | 6 | — | 0530-about.js |
| sendFeedback | 35702 | 9 | — | 0530-about.js |
| openAbout | 35711 | 51 | — | 0530-about.js |
| loadLicenses | 35763 | 10 | — | 0530-about.js |
| openLicenses | 35773 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35802 | 1 | — | 0540-pro.js |
| proPrompt | 35808 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35845 | 5 | — | 0540-pro.js |
| openTerms | 35853 | 1 | — | 0540-pro.js |
| cautionLine | 35859 | 4 | — | 0540-pro.js |
| joinSentences | 35864 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35869 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35881 | 1 | — | 0540-pro.js |
| PRO_LINE | 35883 | 24 | — | 0540-pro.js |
| PRO_INFO | 35908 | 32 | — | 0540-pro.js |
| proFeatures | 35944 | 7 | — | 0540-pro.js |
| proIco | 35974 | 6 | — | 0540-pro.js |
| freeFeatures | 35981 | 6 | — | 0540-pro.js |
| openPro | 35987 | 7 | — | 0540-pro.js |
| proStrip | 35998 | 18 | — | 0540-pro.js |
| fillPro | 36016 | 78 | — | 0540-pro.js |
| buyPro | 36094 | 4 | — | 0540-pro.js |
| restorePro | 36098 | 5 | — | 0540-pro.js |
| proChanged | 36104 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36120 | 30 | — | 0550-export.js |
| plainNumber | 36155 | 4 | — | 0550-export.js |
| clearHistImport | 36167 | 4 | histImport | 0550-export.js |
| importHistory | 36171 | 6 | histImport | 0550-export.js |
| csvContext | 36192 | 6 | — | 0550-export.js |
| readContext | 36198 | 13 | — | 0550-export.js |
| mapSnapshot | 36211 | 1 | — | 0550-export.js |
| fitFormOk | 36216 | 1 | — | 0550-export.js |
| histArith | 36217 | 1 | — | 0550-export.js |
| histValueOk | 36218 | 1 | — | 0550-export.js |
| saysExact | 36221 | 1 | — | 0550-export.js |
| keptValueOk | 36222 | 1 | — | 0550-export.js |
| histDec | 36230 | 1 | — | 0550-export.js |
| histKindCell | 36238 | 1 | — | 0550-export.js |
| histValueCell | 36246 | 1 | — | 0550-export.js |
| histSolFits | 36249 | 9 | — | 0550-export.js |
| histValueFits | 36261 | 21 | — | 0550-export.js |
| histToolFromFile | 36286 | 15 | — | 0550-export.js |
| exprForm | 36305 | 1 | — | 0550-export.js |
| histKeyExpr | 36306 | 1 | — | 0550-export.js |
| histFromComma | 36308 | 7 | — | 0550-export.js |
| histFromFile | 36319 | 6 | — | 0550-export.js |
| histExprFromFile | 36328 | 4 | — | 0550-export.js |
| histMinute | 36334 | 1 | — | 0550-export.js |
| histFileSame | 36347 | 23 | — | 0550-export.js |
| histAnswerKey | 36373 | 6 | — | 0550-export.js |
| histSameLine | 36382 | 2 | — | 0550-export.js |
| renumberRead | 36388 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36403 | 6 | — | 0550-export.js |
| parseHistoryFile | 36410 | 94 | — | 0550-export.js |
| histCsvKey | 36529 | 1 | — | 0550-export.js |
| readHistoryFile | 36538 | 85 | histPinned | 0550-export.js |
| historyFileText | 36627 | 1 | — | 0550-export.js |
| exportHistory | 36630 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36661 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36666 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36674 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36684 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36690 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36699 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36717 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36747 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36770 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36777 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36814 | 7 | — | 0570-back-pause.js |
| resetKeys | 36825 | 5 | — | 0570-back-pause.js |
| resetSheet | 36830 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36855 | 12 | — | 0570-back-pause.js |
| undoReady | 36869 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36873 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36875 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36878 | 7 | — | 0570-back-pause.js |
| resetAll | 36885 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36915 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36924 | 23 | — | 0570-back-pause.js |
| defsOf | 36947 | 1 | — | 0570-back-pause.js |
| namesGone | 36949 | 10 | — | 0570-back-pause.js |
| putBackLater | 36962 | 7 | — | 0570-back-pause.js |
| lostSheet | 36971 | 10 | — | 0570-back-pause.js |
| resetUndo | 36981 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37042 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37051 | 4 | — | 0570-back-pause.js |
| plainObj | 37055 | 1 | — | 0570-back-pause.js |
| keptInner | 37057 | 1 | — | 0570-back-pause.js |
| nameOk | 37059 | 1 | — | 0570-back-pause.js |
| textOk | 37060 | 1 | — | 0570-back-pause.js |
| defVarOk | 37061 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37062 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37065 | 2 | — | 0570-back-pause.js |
| backupValue | 37068 | 57 | — | 0570-back-pause.js |
| backupCheck | 37128 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37177 | 4 | — | 0570-back-pause.js |
| utf8Size | 37202 | 10 | — | 0570-back-pause.js |
| megabytes | 37212 | 1 | — | 0570-back-pause.js |
| groupedInt | 37213 | 1 | — | 0570-back-pause.js |
| backupOver | 37215 | 35 | — | 0570-back-pause.js |
| backupData | 37251 | 24 | — | 0570-back-pause.js |
| backupExport | 37275 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37312 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37326 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37344 | 13 | — | 0570-back-pause.js |
| backupArrived | 37358 | 7 | — | 0570-back-pause.js |
| backupSheet | 37366 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37396 | 1 | — | 0570-back-pause.js |
| defineEach | 37398 | 13 | — | 0570-back-pause.js |
| backupApply | 37411 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37462 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37463 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37496 | 3 | — | 0580-boot.js |
| activeSkin | 37499 | 1 | — | 0580-boot.js |
| skinFace | 37501 | 6 | — | 0580-boot.js |
| openSettingAt | 37508 | 8 | — | 0580-boot.js |
| openThemes | 37517 | 5 | — | 0580-boot.js |
| closeSkinTip | 37527 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37528 | 21 | skinTip | 0580-boot.js |
| tellBars | 37552 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37562 | 7 | — | 0580-boot.js |
| addKeyHint | 37570 | 4 | — | 0580-boot.js |
| syncKeyHints | 37574 | 6 | — | 0580-boot.js |
| fitKeyHints | 37582 | 13 | — | 0580-boot.js |
| applyTheme | 37596 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37627 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 37652 | 19 | — | 0580-boot.js |
| chooseLanguage | 37674 | 5 | — | 0580-boot.js |
| langAutoLabel | 37680 | 5 | — | 0580-boot.js |
| langAutoNote | 37685 | 1 | — | 0580-boot.js |
| setLanguage | 37686 | 25 | — | 0580-boot.js |
| boot | 37735 | 29 | — | 0580-boot.js |
| startupMark | 37769 | 8 | — | 0580-boot.js |
| startEngine | 37777 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
