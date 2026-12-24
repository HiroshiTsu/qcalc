# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,815、ページの関数の一番上の関数 1,700、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23722 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31762 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30793 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25138 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5468 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23466 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26580 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32518 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28619 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14229 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35263 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17186 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25793 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22551 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9345 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19859 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33570 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21544 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20629 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17409 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22343 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11762 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30393 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26949 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33319 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16929 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17972 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4925 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16681 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14932 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11931 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28853 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11086 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27130 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8462 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27259 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30666 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12978 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37443 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5416 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5416 | 3 | 2 | commit, commitWork |
| skinTip | 37508 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5416 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12369 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12978 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36146 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28045 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35660 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5416 | 2 | 1 | commitWork |
| flashTimer | 5761 | 2 | 1 | flashRecorded |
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
| typedIn | 5430 | 1 | — | 0100-giac-1.js |
| commit | 5445 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5465 | 3 | — | 0100-giac-1.js |
| commitWork | 5468 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5753 | 1 | — | 0100-giac-1.js |
| keptStale | 5754 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5758 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5762 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5772 | 12 | — | 0100-giac-1.js |
| keepLine | 5784 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5825 | 20 | — | 0100-giac-1.js |
| releaseKept | 5847 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5879 | 1 | — | 0100-giac-1.js |
| keptCut | 5886 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5937 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5962 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5990 | 16 | — | 0100-giac-1.js |
| definitionMade | 6006 | 26 | — | 0100-giac-1.js |
| setInput | 6032 | 12 | — | 0100-giac-1.js |
| hasAns | 6050 | 1 | — | 0110-giac-2.js |
| ansResolved | 6051 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6072 | 7 | — | 0110-giac-2.js |
| announce | 6104 | 7 | — | 0110-giac-2.js |
| formBoxes | 6137 | 1 | — | 0110-giac-2.js |
| cfRow | 6139 | 1 | — | 0110-giac-2.js |
| cfCol | 6140 | 1 | — | 0110-giac-2.js |
| cfOp | 6141 | 1 | — | 0110-giac-2.js |
| cfBig | 6142 | 1 | — | 0110-giac-2.js |
| cfT | 6143 | 1 | — | 0110-giac-2.js |
| cfLbl | 6144 | 1 | — | 0110-giac-2.js |
| textWidth | 6244 | 1 | — | 0110-giac-2.js |
| cfTeX | 6246 | 1 | — | 0110-giac-2.js |
| renderTeX | 6247 | 4 | — | 0110-giac-2.js |
| scanBox | 6255 | 11 | — | 0110-giac-2.js |
| boxText | 6267 | 5 | — | 0110-giac-2.js |
| asUnknown | 6275 | 5 | — | 0110-giac-2.js |
| formUnknown | 6283 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6285 | 9 | — | 0110-giac-2.js |
| formVar | 6295 | 5 | — | 0110-giac-2.js |
| formValue | 6300 | 10 | — | 0110-giac-2.js |
| eqNames | 6311 | 4 | — | 0110-giac-2.js |
| countEq | 6315 | 1 | — | 0110-giac-2.js |
| formProblems | 6317 | 36 | — | 0110-giac-2.js |
| formMissing | 6354 | 9 | — | 0110-giac-2.js |
| openForm | 6364 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6487 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6549 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6573 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6623 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6627 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6662 | 7 | — | 0110-giac-2.js |
| showCellPos | 6669 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6674 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6703 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6713 | 1 | — | 0110-giac-2.js |
| buildEquations | 6714 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6748 | 2 | — | 0110-giac-2.js |
| removeEquation | 6750 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6761 | 6 | — | 0110-giac-2.js |
| eqSide | 6768 | 5 | — | 0110-giac-2.js |
| solveExpr | 6773 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6787 | 4 | — | 0110-giac-2.js |
| closeForm | 6791 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6803 | 4 | — | 0110-giac-2.js |
| focusBox | 6810 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6819 | 11 | — | 0110-giac-2.js |
| formEnter | 6833 | 17 | — | 0110-giac-2.js |
| formChanged | 6850 | 68 | — | 0110-giac-2.js |
| revealResult | 6922 | 14 | — | 0110-giac-2.js |
| formInsert | 6937 | 17 | — | 0110-giac-2.js |
| formCalculate | 6954 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6987 | 8 | — | 0110-giac-2.js |
| formRestore | 6995 | 8 | — | 0110-giac-2.js |
| formRemember | 7004 | 19 | — | 0110-giac-2.js |
| keepDraft | 7026 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7031 | 5 | — | 0110-giac-2.js |
| formStep | 7037 | 14 | — | 0110-giac-2.js |
| formClear | 7051 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7062 | 23 | — | 0110-giac-2.js |
| matrixCells | 7086 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7096 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7109 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7126 | 11 | — | 0110-giac-2.js |
| pasteValue | 7139 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7147 | 10 | — | 0110-giac-2.js |
| pastedValues | 7158 | 12 | — | 0110-giac-2.js |
| pasteText | 7172 | 6 | — | 0110-giac-2.js |
| clipApi | 7181 | 1 | — | 0110-giac-2.js |
| clipShow | 7184 | 4 | — | 0110-giac-2.js |
| clipLook | 7188 | 8 | — | 0110-giac-2.js |
| clipPaste | 7196 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7209 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7276 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7285 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7314 | 27 | — | 0110-giac-2.js |
| parseBlock | 7341 | 17 | — | 0110-giac-2.js |
| formPaste | 7358 | 42 | — | 0110-giac-2.js |
| splitTop | 7402 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7413 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7456 | 9 | — | 0110-giac-2.js |
| hasX | 7471 | 1 | — | 0110-giac-2.js |
| r6 | 7472 | 1 | — | 0110-giac-2.js |
| eqVars | 7473 | 4 | — | 0110-giac-2.js |
| formGraphable | 7477 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7497 | 12 | — | 0110-giac-2.js |
| around | 7509 | 1 | — | 0110-giac-2.js |
| pairText | 7510 | 1 | — | 0110-giac-2.js |
| formGraph | 7511 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7595 | 11 | — | 0120-giac-3.js |
| plotSystem | 7607 | 15 | — | 0120-giac-3.js |
| matrixRows | 7633 | 15 | — | 0120-giac-3.js |
| graphRoute | 7648 | 39 | — | 0120-giac-3.js |
| graphOf | 7687 | 23 | — | 0120-giac-3.js |
| graphLabel | 7711 | 2 | — | 0120-giac-3.js |
| plottable | 7718 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7727 | 1 | — | 0120-giac-3.js |
| beforeClose | 7729 | 4 | — | 0120-giac-3.js |
| selectBox | 7735 | 17 | — | 0120-giac-3.js |
| firstPart | 7754 | 1 | — | 0120-giac-3.js |
| referenceParts | 7768 | 1 | — | 0120-giac-3.js |
| referenceText | 7769 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7770 | 1 | — | 0120-giac-3.js |
| lineRefs | 7772 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7773 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7800 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7821 | 22 | — | 0120-giac-3.js |
| putAns | 7847 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7858 | 1 | — | 0120-giac-3.js |
| isOwnName | 7869 | 1 | — | 0120-giac-3.js |
| ansApart | 7870 | 1 | — | 0120-giac-3.js |
| ansFixed | 7871 | 12 | — | 0120-giac-3.js |
| ansNot | 7883 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7897 | 1 | — | 0120-giac-3.js |
| hasConstant | 7930 | 4 | — | 0120-giac-3.js |
| rowValue | 7935 | 9 | — | 0120-giac-3.js |
| insertText | 7947 | 1 | — | 0120-giac-3.js |
| wrapValue | 7948 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7951 | 7 | — | 0120-giac-3.js |
| roundHowText | 7959 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7965 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7971 | 1 | — | 0120-giac-3.js |
| sureZeros | 7976 | 5 | — | 0120-giac-3.js |
| farFrom | 7982 | 8 | — | 0120-giac-3.js |
| halfUlp | 7991 | 1 | — | 0120-giac-3.js |
| keptValue | 7999 | 9 | — | 0120-giac-3.js |
| applyUnc | 8010 | 1 | — | 0120-giac-3.js |
| settlePM | 8015 | 1 | — | 0120-giac-3.js |
| settleUnc | 8020 | 23 | — | 0120-giac-3.js |
| pmRight | 8060 | 1 | — | 0120-giac-3.js |
| lossKind | 8061 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8076 | 1 | — | 0120-giac-3.js |
| lossFound | 8080 | 18 | — | 0120-giac-3.js |
| settleLoss | 8100 | 35 | — | 0120-giac-3.js |
| lossPreview | 8137 | 6 | — | 0120-giac-3.js |
| decParts | 8145 | 1 | — | 0120-giac-3.js |
| sigDigits | 8147 | 1 | — | 0120-giac-3.js |
| roundSig | 8149 | 1 | — | 0120-giac-3.js |
| decAgree | 8151 | 1 | — | 0120-giac-3.js |
| curPrecision | 8153 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8157 | 1 | — | 0120-giac-3.js |
| ansBack | 8173 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8191 | 1 | — | 0120-giac-3.js |
| bigGet | 8197 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8200 | 1 | — | 0120-giac-3.js |
| bigTried | 8201 | 1 | — | 0120-giac-3.js |
| hpGet | 8202 | 1 | — | 0120-giac-3.js |
| selUnc | 8206 | 5 | — | 0120-giac-3.js |
| lineUsable | 8212 | 1 | — | 0120-giac-3.js |
| refApprox | 8214 | 7 | — | 0120-giac-3.js |
| refineRefs | 8225 | 36 | — | 0120-giac-3.js |
| askExact | 8267 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8275 | 10 | — | 0120-giac-3.js |
| knowSure | 8287 | 26 | — | 0120-giac-3.js |
| sureRefs | 8314 | 6 | — | 0120-giac-3.js |
| lineAgain | 8325 | 1 | — | 0120-giac-3.js |
| ungrouped | 8326 | 1 | — | 0120-giac-3.js |
| bigExact | 8327 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8368 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8380 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8386 | 4 | — | 0120-giac-3.js |
| insertResult | 8391 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8429 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8438 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8440 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8446 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8447 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8455 | 1 | — | 0120-giac-3.js |
| renderHistory | 8463 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8502 | 4 | — | 0120-giac-3.js |
| drawOlder | 8506 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8521 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8525 | 12 | — | 0120-giac-3.js |
| historyItem | 8538 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8601 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8627 | 16 | — | 0120-giac-3.js |
| oneItems | 8650 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8651 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8652 | 11 | — | 0120-giac-3.js |
| oneLines | 8663 | 14 | — | 0120-giac-3.js |
| edgeFade | 8679 | 6 | — | 0120-giac-3.js |
| fadeSel | 8689 | 1 | — | 0120-giac-3.js |
| fadesIn | 8690 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8703 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8715 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8746 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8798 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8799 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8807 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8842 | 1 | — | 0120-giac-3.js |
| historyMenu | 8843 | 93 | — | 0120-giac-3.js |
| functionOfX | 8939 | 8 | — | 0120-giac-3.js |
| outerParens | 8948 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8967 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9026 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9036 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9046 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9059 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9063 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9075 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9077 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9090 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9093 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9113 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9119 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9120 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9127 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9157 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9158 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9162 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9180 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9298 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9345 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9536 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9598 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9633 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9654 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10768 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10782 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10785 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10791 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10792 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10809 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10813 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10814 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10826 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10836 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10898 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10938 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11070 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11112 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11119 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11120 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11132 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11133 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11134 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11135 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11141 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11167 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11178 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11192 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11260 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11302 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11311 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11320 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11329 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11339 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11355 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11363 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11369 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11385 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11390 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11402 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11403 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11405 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11408 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11414 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11427 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11428 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11430 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11437 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11455 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11466 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11471 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11485 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11501 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11508 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11516 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11517 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11566 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11568 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11612 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11630 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11638 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11659 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11660 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11673 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11689 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11723 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11737 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11744 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11745 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11757 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11762 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11923 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11933 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11951 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11960 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11981 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11987 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12008 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12014 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12024 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12039 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12071 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12076 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12115 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12145 | 4 | — | 0150-a-line-of-the.js |
| layers | 12149 | 17 | — | 0150-a-line-of-the.js |
| panel | 12168 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12213 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12288 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12296 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12313 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12370 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12375 | 14 | — | 0160-examples.js |
| runStarter | 12389 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12399 | 1 | — | 0160-examples.js |
| useExample | 12541 | 5 | — | 0160-examples.js |
| openExamples | 12546 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12580 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12620 | 7 | — | 0170-catalogs.js |
| catName | 12664 | 1 | — | 0170-catalogs.js |
| openCatalog | 12817 | 68 | — | 0170-catalogs.js |
| localName | 12890 | 8 | — | 0170-catalogs.js |
| catalogRow | 12898 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12938 | 6 | — | 0170-catalogs.js |
| argSep | 12946 | 1 | — | 0170-catalogs.js |
| syntaxText | 12947 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12958 | 4 | — | 0170-catalogs.js |
| useItem | 12962 | 5 | — | 0170-catalogs.js |
| unitText | 13004 | 5 | — | 0170-catalogs.js |
| loadSugData | 13009 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13016 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13044 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13060 | 15 | — | 0170-catalogs.js |
| unitsIn | 13077 | 14 | — | 0170-catalogs.js |
| unitNote | 13091 | 1 | — | 0170-catalogs.js |
| conversionChips | 13130 | 13 | — | 0170-catalogs.js |
| nameChips | 13145 | 40 | — | 0170-catalogs.js |
| unitCategory | 13186 | 4 | — | 0170-catalogs.js |
| showSuggest | 13190 | 11 | — | 0170-catalogs.js |
| applySuggest | 13202 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13229 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13271 | 62 | — | 0170-catalogs.js |
| argContext | 13339 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13357 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13394 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13426 | 1 | — | 0180-plot.js |
| topParts | 13428 | 12 | — | 0180-plot.js |
| topEquals | 13441 | 9 | — | 0180-plot.js |
| polarText | 13451 | 1 | — | 0180-plot.js |
| lineItems | 13453 | 28 | — | 0180-plot.js |
| equal2dKey | 13485 | 1 | — | 0180-plot.js |
| equal2dFor | 13486 | 9 | — | 0180-plot.js |
| plotItems | 13495 | 7 | — | 0180-plot.js |
| itemDefines | 13505 | 1 | — | 0180-plot.js |
| boxKind | 13520 | 1 | — | 0180-plot.js |
| tRange | 13522 | 1 | — | 0180-plot.js |
| sampleCurve | 13524 | 28 | — | 0180-plot.js |
| marchCells | 13554 | 48 | — | 0180-plot.js |
| gridAxis | 13602 | 1 | — | 0180-plot.js |
| computeImplicit | 13604 | 50 | — | 0180-plot.js |
| implicitWindow | 13655 | 8 | — | 0180-plot.js |
| shownExpr | 13666 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13678 | 1 | — | 0190-sliders.js |
| fkLetters | 13681 | 4 | — | 0190-sliders.js |
| sliderLetters | 13685 | 10 | — | 0190-sliders.js |
| withSliders | 13696 | 4 | — | 0190-sliders.js |
| sliderOf | 13703 | 9 | — | 0190-sliders.js |
| sliderSet | 13712 | 5 | — | 0190-sliders.js |
| sliderValues | 13717 | 5 | — | 0190-sliders.js |
| sliderShown | 13722 | 1 | — | 0190-sliders.js |
| sliderBox | 13725 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13853 | 22 | — | 0190-sliders.js |
| sliderGif | 13877 | 39 | — | 0190-sliders.js |
| frameWithBand | 13917 | 12 | — | 0190-sliders.js |
| closedCurve | 13931 | 6 | — | 0190-sliders.js |
| selfCrossings | 13943 | 35 | — | 0190-sliders.js |
| crossesItself | 13978 | 38 | — | 0190-sliders.js |
| polarCover | 14025 | 40 | — | 0190-sliders.js |
| overlapShare | 14065 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14105 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14136 | 1 | — | 0190-sliders.js |
| curveValue | 14137 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14155 | 23 | — | 0190-sliders.js |
| computeCurves | 14178 | 12 | — | 0190-sliders.js |
| curvesBox | 14191 | 8 | — | 0190-sliders.js |
| drawCurves | 14199 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14219 | 10 | — | 0190-sliders.js |
| openPlot | 14229 | 212 | — | 0190-sliders.js |
| openPlotWith | 14449 | 30 | — | 0190-sliders.js |
| askEngine | 14484 | 4 | — | 0190-sliders.js |
| askNumber | 14493 | 4 | — | 0190-sliders.js |
| askText | 14499 | 1 | — | 0190-sliders.js |
| withoutC | 14503 | 8 | — | 0190-sliders.js |
| applyPending | 14512 | 45 | — | 0190-sliders.js |
| compute | 14557 | 98 | — | 0190-sliders.js |
| autoView | 14655 | 50 | — | 0190-sliders.js |
| ctlRoom | 14706 | 4 | — | 0190-sliders.js |
| withoutRoom | 14711 | 5 | — | 0190-sliders.js |
| gifRoom | 14717 | 5 | — | 0190-sliders.js |
| niceStep | 14722 | 6 | — | 0190-sliders.js |
| fmt | 14729 | 7 | — | 0190-sliders.js |
| gridValues | 14738 | 8 | — | 0190-sliders.js |
| viewOk | 14747 | 4 | — | 0190-sliders.js |
| draw | 14751 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14862 | 27 | — | 0190-sliders.js |
| shortValue | 14891 | 10 | — | 0190-sliders.js |
| zoom | 14901 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14932 | 134 | — | 0190-sliders.js |
| showPoint | 15066 | 22 | — | 0190-sliders.js |
| setItems | 15089 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15121 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15169 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15170 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15175 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15191 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15195 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15196 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15211 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15240 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15250 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15271 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15323 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15330 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15334 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15345 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15356 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15366 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15392 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15408 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15429 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15436 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15443 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15462 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15480 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15482 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15495 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15524 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15529 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15542 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15550 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15552 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15572 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15595 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15601 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15608 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15627 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15658 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15670 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15683 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15685 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15690 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15696 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15697 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15699 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15700 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15707 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15718 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15746 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15814 | 62 | — | 0230-area.js |
| syncAreaBox | 15877 | 8 | — | 0230-area.js |
| setAreaOpen | 15887 | 11 | — | 0230-area.js |
| revToggled | 15900 | 11 | — | 0230-area.js |
| revFailed | 15919 | 6 | — | 0230-area.js |
| revLit | 15925 | 1 | — | 0230-area.js |
| revTo3d | 15926 | 25 | — | 0230-area.js |
| revHint | 15953 | 13 | — | 0230-area.js |
| revReady | 15968 | 7 | — | 0230-area.js |
| buildShapes | 15979 | 27 | — | 0230-area.js |
| buildShapes2d | 16006 | 1 | — | 0230-area.js |
| drawShape2d | 16009 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16021 | 23 | — | 0230-area.js |
| areaG | 16044 | 1 | — | 0230-area.js |
| areaTyped | 16048 | 1 | — | 0230-area.js |
| areaPairChanged | 16049 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16121 | 16 | — | 0230-area.js |
| findCrossings | 16141 | 35 | — | 0230-area.js |
| crossingsOver | 16179 | 12 | — | 0230-area.js |
| niceNumber | 16193 | 14 | — | 0230-area.js |
| short | 16207 | 1 | — | 0230-area.js |
| splitRoots | 16209 | 8 | — | 0230-area.js |
| computeArea | 16220 | 11 | — | 0230-area.js |
| areaNotDrawn | 16232 | 10 | — | 0230-area.js |
| areaKey | 16243 | 4 | — | 0230-area.js |
| showAreaMode | 16247 | 7 | — | 0230-area.js |
| setAreaMode | 16254 | 11 | — | 0230-area.js |
| revealArea | 16266 | 9 | — | 0230-area.js |
| computeAreaOnly | 16276 | 75 | — | 0230-area.js |
| seriesY | 16353 | 11 | — | 0230-area.js |
| drawArea | 16364 | 88 | — | 0230-area.js |
| fmtK | 16453 | 5 | — | 0230-area.js |
| revState | 16459 | 4 | — | 0230-area.js |
| revUndoable | 16463 | 12 | — | 0230-area.js |
| revRestore | 16475 | 7 | — | 0230-area.js |
| revOpen | 16483 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16502 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16503 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16505 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16510 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16522 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16525 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16540 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16574 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16581 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16589 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16610 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16620 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16624 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16679 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16681 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16819 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16846 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16929 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17075 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17107 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17120 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17136 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17137 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17139 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17151 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17164 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17171 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17175 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17186 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17392 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17409 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17574 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17592 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17595 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17619 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17639 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17646 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17671 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17684 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17750 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17863 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17898 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17911 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17941 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17963 | 1 | — | 0260-volume.js |
| shapeTo3d | 17965 | 7 | — | 0260-volume.js |
| buildVolume3d | 17972 | 143 | — | 0260-volume.js |
| volumeAuto | 18117 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18129 | 6 | — | 0260-volume.js |
| drawSphere | 18137 | 26 | — | 0260-volume.js |
| clearVolume | 18164 | 8 | — | 0260-volume.js |
| setVolumeShade | 18174 | 15 | — | 0260-volume.js |
| solidNow | 18197 | 7 | — | 0260-volume.js |
| showSolidValues | 18204 | 17 | — | 0260-volume.js |
| solidRefresh | 18222 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18227 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18234 | 30 | — | 0260-volume.js |
| volumeSetup | 18265 | 10 | — | 0260-volume.js |
| realRegion | 18285 | 10 | — | 0260-volume.js |
| findRealRegion | 18295 | 58 | — | 0260-volume.js |
| signChanges | 18354 | 9 | — | 0260-volume.js |
| polar | 18363 | 1 | — | 0260-volume.js |
| regionExpr | 18366 | 6 | — | 0260-volume.js |
| regionNumeric | 18374 | 10 | — | 0260-volume.js |
| regionDigits | 18385 | 1 | — | 0260-volume.js |
| regionExact | 18391 | 1 | — | 0260-volume.js |
| regionIntegral | 18394 | 9 | — | 0260-volume.js |
| aboutValue | 18404 | 1 | — | 0260-volume.js |
| computeVolume | 18407 | 32 | — | 0260-volume.js |
| encOffer | 18442 | 9 | — | 0260-volume.js |
| computeSurface | 18453 | 64 | — | 0260-volume.js |
| encD | 18540 | 1 | — | 0260-volume.js |
| encGrid | 18542 | 5 | — | 0260-volume.js |
| encParts | 18548 | 22 | — | 0260-volume.js |
| encEdge | 18572 | 14 | — | 0260-volume.js |
| nearSimples | 18587 | 12 | — | 0260-volume.js |
| nearSimple | 18599 | 1 | — | 0260-volume.js |
| shiftSq | 18601 | 1 | — | 0260-volume.js |
| encValues | 18603 | 1 | — | 0260-volume.js |
| encRound | 18605 | 39 | — | 0260-volume.js |
| encRect | 18646 | 33 | — | 0260-volume.js |
| encSum | 18681 | 28 | — | 0260-volume.js |
| encNumeric | 18711 | 6 | — | 0260-volume.js |
| encText | 18718 | 12 | — | 0260-volume.js |
| encExpr | 18732 | 13 | — | 0260-volume.js |
| encIntegral | 18747 | 20 | — | 0260-volume.js |
| encRegion | 18770 | 34 | — | 0260-volume.js |
| computeEnclosed | 18805 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18895 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18896 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18909 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18921 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18942 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18944 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19044 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19117 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19134 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19134 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19136 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19143 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19158 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19166 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19172 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19206 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19216 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19228 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19312 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19318 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19327 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19406 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19408 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19417 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19442 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19473 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19539 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19559 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19572 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19583 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19584 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19590 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19648 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19649 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19649 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19650 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19651 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19652 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19653 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19690 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19704 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19705 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19711 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19735 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19744 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19779 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19786 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19789 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19796 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19814 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19820 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19846 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19853 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19858 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19859 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20047 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20060 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20110 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20118 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20134 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20168 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20186 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20187 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20194 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20200 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20212 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20217 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20232 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20251 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20272 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20322 | 10 | — | 0290-3d-plot-1.js |
| labText | 20333 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20336 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20337 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20348 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20363 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20368 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20387 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20402 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20431 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20433 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20435 | 1 | — | 0290-3d-plot-1.js |
| digits | 20437 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20447 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20451 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20458 | 29 | — | 0290-3d-plot-1.js |
| digText | 20488 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20497 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20499 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20501 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20505 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20517 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20597 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20606 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20622 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20629 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20802 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20829 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20858 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20879 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20891 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20904 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20917 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20975 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20978 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21007 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21085 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21116 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21157 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21202 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21209 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21215 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21224 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21229 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21235 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21236 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21237 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21241 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21242 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21243 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21251 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21303 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21327 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21384 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21414 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21447 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21471 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21478 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21537 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21544 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21755 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21774 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21817 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21820 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21821 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21823 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21827 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21833 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21948 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21997 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22017 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22152 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22165 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22222 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22343 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22508 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22551 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22752 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22773 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22775 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22786 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22805 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22836 | 1 | — | 0310-3d-plot-3.js |
| pp | 22838 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22841 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22848 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22858 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22865 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22903 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22943 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22951 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22958 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22988 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22990 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22997 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23014 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23028 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23103 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23218 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23288 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23317 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23370 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23395 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23454 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23466 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23718 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23722 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24509 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24522 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24543 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24574 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24794 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24795 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24797 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24806 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24807 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24809 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24812 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24813 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24819 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24830 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24831 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24844 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24877 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24891 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24911 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24934 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24958 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 24978 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24995 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25000 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25006 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25020 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25021 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25038 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25064 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25075 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25099 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25112 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25138 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25678 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25684 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25686 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25705 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25763 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25767 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25773 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25781 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25793 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 25995 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26057 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26060 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26063 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26064 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26065 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26091 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26098 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26110 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26119 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26139 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26162 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26168 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26172 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26191 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26229 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26273 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26307 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26309 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26310 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26316 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26318 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26330 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26343 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26355 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26366 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26385 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26398 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26420 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26427 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26439 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26444 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26489 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26517 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26532 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26580 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26800 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26825 | 14 | — | 0380-user-definitions.js |
| noteNames | 26840 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26859 | 8 | — | 0380-user-definitions.js |
| noArgument | 26868 | 1 | — | 0380-user-definitions.js |
| savedForm | 26870 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26875 | 30 | — | 0380-user-definitions.js |
| renameDef | 26909 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26920 | 5 | — | 0380-user-definitions.js |
| defsNow | 26926 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26932 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26948 | 1 | — | 0380-user-definitions.js |
| openDefs | 26949 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27104 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27112 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27131 | 9 | — | 0390-exchange-rates.js |
| openRates | 27140 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27175 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27185 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27186 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27195 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27206 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27216 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27260 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27281 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27293 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27306 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27319 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27320 | 28 | — | 0400-history-search-selection.js |
| selKey | 27353 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27354 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27378 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27403 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27411 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27440 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27448 | 12 | — | 0400-history-search-selection.js |
| selMore | 27460 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27533 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27538 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27550 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27551 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27567 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27576 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27602 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27628 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27642 | 7 | — | 0410-memory-keys.js |
| showMemory | 27649 | 10 | — | 0410-memory-keys.js |
| memOp | 27665 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27683 | 3 | — | 0410-memory-keys.js |
| memAdd | 27688 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27757 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 27774 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27779 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27796 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27806 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27812 | 5 | — | 0420-what-is-new.js |
| closeNews | 27819 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27820 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27876 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27899 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27900 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27903 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27914 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27916 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27945 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27955 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27960 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27969 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28019 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28021 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28037 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28046 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28055 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28073 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28095 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28113 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28122 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28139 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28142 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28148 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28157 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28167 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28178 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28203 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28207 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28214 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28235 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28236 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28250 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28256 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28262 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28277 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28381 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28388 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28416 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28422 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28431 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28438 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28445 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28447 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28453 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28458 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28463 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28464 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28465 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28474 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28479 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28490 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28497 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28521 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28524 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28541 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28572 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28579 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28582 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28585 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28589 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28600 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28619 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28838 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28856 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28858 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28866 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28869 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28878 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28885 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28892 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28920 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28921 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28925 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28937 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28951 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29013 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29046 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29134 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29147 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29184 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29186 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29188 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29191 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29198 | 1 | — | 0440-everyday-calculations.js |
| grown | 29201 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29203 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29282 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29284 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29323 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29330 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29332 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29333 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29335 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29335 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29337 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29339 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29342 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29346 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29346 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29348 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29349 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29350 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29352 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29354 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29367 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29371 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29372 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29376 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29435 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29445 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29455 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29553 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29627 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29676 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29753 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29793 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29799 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29857 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29864 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29866 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29887 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29894 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29940 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29955 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29959 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29965 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29971 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 30017 | 1 | — | 0450-conversion.js |
| fuelFrom | 30018 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30021 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30040 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30042 | 5 | — | 0460-statistics-1.js |
| statNum | 30048 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30063 | 5 | — | 0460-statistics-1.js |
| statVal | 30072 | 4 | — | 0460-statistics-1.js |
| statPlain | 30084 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30095 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30107 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30119 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30132 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30139 | 4 | — | 0460-statistics-1.js |
| statMedian | 30149 | 1 | — | 0460-statistics-1.js |
| statSum | 30153 | 5 | — | 0460-statistics-1.js |
| statOne | 30159 | 17 | — | 0460-statistics-1.js |
| allSame | 30179 | 1 | — | 0460-statistics-1.js |
| statLine | 30182 | 17 | — | 0460-statistics-1.js |
| statR2 | 30201 | 10 | — | 0460-statistics-1.js |
| statModels | 30212 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30329 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30342 | 21 | — | 0460-statistics-1.js |
| slipKey | 30391 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30393 | 155 | — | 0460-statistics-1.js |
| importDecode | 30563 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30580 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30601 | 7 | — | 0460-statistics-1.js |
| importParse | 30609 | 33 | — | 0460-statistics-1.js |
| importFailText | 30642 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30653 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30668 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30743 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30767 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30773 | 2 | — | 0460-statistics-1.js |
| noteWord | 30777 | 1 | — | 0460-statistics-1.js |
| noteUses | 30779 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30793 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31467 | 9 | — | 0460-statistics-1.js |
| DISTS | 31477 | 7 | — | 0460-statistics-1.js |
| distCheck | 31486 | 7 | — | 0460-statistics-1.js |
| distPdf | 31494 | 14 | — | 0460-statistics-1.js |
| distMoments | 31529 | 7 | — | 0470-statistics-2.js |
| distRange | 31536 | 8 | — | 0470-statistics-2.js |
| distExpr | 31550 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31567 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31610 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31638 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31654 | 8 | — | 0470-statistics-2.js |
| tickNum | 31662 | 1 | — | 0470-statistics-2.js |
| binStep | 31666 | 10 | — | 0470-statistics-2.js |
| statPoly | 31677 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31698 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31700 | 1 | — | 0470-statistics-2.js |
| statsNow | 31706 | 1 | — | 0470-statistics-2.js |
| statsWith | 31713 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31725 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31748 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31762 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32504 | 5 | — | 0470-statistics-2.js |
| convertPane | 32511 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32518 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32942 | 1 | — | 0480-tools-1.js |
| toolMatches | 32943 | 6 | — | 0480-tools-1.js |
| toolTexts | 32954 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32967 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32976 | 4 | — | 0480-tools-1.js |
| toolMoment | 32985 | 1 | — | 0480-tools-1.js |
| toolCopy | 32986 | 1 | — | 0480-tools-1.js |
| toolKeep | 32987 | 1 | — | 0480-tools-1.js |
| toolMemo | 32989 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32990 | 1 | — | 0480-tools-1.js |
| itApi | 32991 | 8 | — | 0480-tools-1.js |
| loadCAD | 33000 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33006 | 4 | — | 0480-tools-1.js |
| cadApi | 33010 | 12 | — | 0480-tools-1.js |
| openCAD | 33022 | 4 | — | 0480-tools-1.js |
| pickCad | 33028 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33053 | 8 | — | 0480-tools-1.js |
| cadArrived | 33061 | 26 | — | 0480-tools-1.js |
| loadAR | 33088 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33091 | 4 | — | 0480-tools-1.js |
| arApi | 33097 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33104 | 3 | — | 0480-tools-1.js |
| loadTech | 33110 | 4 | — | 0480-tools-1.js |
| jsonOf | 33114 | 1 | — | 0480-tools-1.js |
| techApi | 33115 | 23 | — | 0480-tools-1.js |
| openTech | 33138 | 3 | — | 0480-tools-1.js |
| openToolLine | 33142 | 1 | — | 0480-tools-1.js |
| itKindOf | 33147 | 15 | — | 0480-tools-1.js |
| itWork | 33162 | 4 | — | 0480-tools-1.js |
| itPreview | 33167 | 8 | — | 0480-tools-1.js |
| itCommit | 33176 | 11 | — | 0480-tools-1.js |
| updateItBand | 33190 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33206 | 3 | — | 0480-tools-1.js |
| useTool | 33209 | 11 | — | 0480-tools-1.js |
| toolRow | 33220 | 5 | — | 0480-tools-1.js |
| openTools | 33225 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33291 | 2 | — | 0480-tools-1.js |
| PV | 33294 | 23 | — | 0480-tools-1.js |
| PHYS | 33319 | 144 | — | 0480-tools-1.js |
| sigDigits | 33464 | 8 | — | 0480-tools-1.js |
| sigRound | 33474 | 13 | — | 0480-tools-1.js |
| unitShow | 33488 | 1 | — | 0480-tools-1.js |
| supNum | 33489 | 1 | — | 0480-tools-1.js |
| unitDim | 33492 | 8 | — | 0480-tools-1.js |
| closedExpr | 33503 | 1 | — | 0480-tools-1.js |
| physValue | 33504 | 16 | — | 0480-tools-1.js |
| physParse | 33521 | 6 | — | 0480-tools-1.js |
| physSolve | 33528 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33570 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33765 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33766 | 1 | — | 0480-tools-1.js |
| prRng | 33769 | 5 | — | 0480-tools-1.js |
| prGcd | 33774 | 1 | — | 0480-tools-1.js |
| prQ | 33775 | 1 | — | 0480-tools-1.js |
| prQtext | 33776 | 1 | — | 0480-tools-1.js |
| prPoly | 33779 | 9 | — | 0480-tools-1.js |
| prMake | 33789 | 75 | — | 0480-tools-1.js |
| prSteps | 33865 | 1 | — | 0480-tools-1.js |
| prAsk | 33866 | 6 | — | 0480-tools-1.js |
| prAnswer | 33873 | 8 | — | 0480-tools-1.js |
| prParts | 33882 | 7 | — | 0480-tools-1.js |
| prJudge | 33890 | 23 | — | 0480-tools-1.js |
| prHint | 33914 | 11 | — | 0480-tools-1.js |
| prRedo | 33925 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33926 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33927 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33931 | 2 | — | 0480-tools-1.js |
| prIsIT | 33933 | 1 | — | 0480-tools-1.js |
| prSub | 33934 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33935 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33936 | 76 | — | 0480-tools-1.js |
| prAskIT | 34012 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34038 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34050 | 18 | — | 0480-tools-1.js |
| prHintIT | 34069 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34097 | 32 | — | 0480-tools-1.js |
| itGoName | 34245 | 6 | — | 0490-tools-2.js |
| itGo | 34251 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34256 | 23 | — | 0490-tools-2.js |
| openITIndex | 34279 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34293 | 13 | — | 0490-tools-2.js |
| prPrint | 34306 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34316 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34426 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34510 | 1 | — | 0490-tools-2.js |
| cardOf | 34519 | 1 | — | 0490-tools-2.js |
| levelName | 34520 | 1 | — | 0490-tools-2.js |
| openLearn | 34521 | 30 | — | 0490-tools-2.js |
| cardGraph | 34552 | 37 | — | 0490-tools-2.js |
| cardExample | 34593 | 18 | — | 0490-tools-2.js |
| cardSection | 34611 | 1 | — | 0490-tools-2.js |
| symLearned | 34628 | 1 | — | 0490-tools-2.js |
| symDictInto | 34629 | 25 | — | 0490-tools-2.js |
| symExample | 34658 | 7 | — | 0490-tools-2.js |
| symSlider | 34666 | 28 | — | 0490-tools-2.js |
| openSymCard | 34695 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34722 | 33 | — | 0490-tools-2.js |
| openCard | 34756 | 34 | — | 0490-tools-2.js |
| autoArgs | 34791 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34792 | 27 | — | 0490-tools-2.js |
| keyWhere | 34823 | 8 | — | 0490-tools-2.js |
| howShown | 34831 | 1 | — | 0490-tools-2.js |
| howGo | 34832 | 1 | — | 0490-tools-2.js |
| howRow | 34833 | 9 | — | 0490-tools-2.js |
| cardForLine | 34843 | 24 | — | 0490-tools-2.js |
| cardKeys | 34868 | 1 | — | 0490-tools-2.js |
| cardHow | 34873 | 7 | — | 0490-tools-2.js |
| lsE | 34881 | 1 | — | 0490-tools-2.js |
| lsS | 34882 | 1 | — | 0490-tools-2.js |
| ownText | 34884 | 1 | — | 0490-tools-2.js |
| lessonFill | 34895 | 10 | — | 0490-tools-2.js |
| prHow | 34907 | 1 | — | 0490-tools-2.js |
| unitSheet | 34910 | 10 | — | 0490-tools-2.js |
| newestLine | 34923 | 1 | — | 0490-tools-2.js |
| openToolId | 34924 | 1 | — | 0490-tools-2.js |
| open3dTry | 34925 | 7 | — | 0490-tools-2.js |
| needLine | 34932 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34933 | 36 | — | 0490-tools-2.js |
| openAppCard | 34969 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34988 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34993 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35001 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35013 | 8 | — | 0500-lists.js |
| openLists | 35021 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35045 | 2 | — | 0510-result-actions.js |
| copyActs | 35047 | 1 | — | 0510-result-actions.js |
| valueSheet | 35048 | 6 | — | 0510-result-actions.js |
| resultSheet | 35062 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35075 | 7 | — | 0510-result-actions.js |
| keepResult | 35089 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35263 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35471 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35513 | 1 | — | 0520-settings.js |
| updateChips | 35514 | 12 | — | 0520-settings.js |
| fitBar | 35534 | 6 | — | 0520-settings.js |
| fitEntry | 35559 | 26 | — | 0520-settings.js |
| fieldInSight | 35587 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35597 | 10 | — | 0520-settings.js |
| precisionOther | 35608 | 6 | — | 0520-settings.js |
| cycle | 35614 | 7 | — | 0520-settings.js |
| quickNow | 35625 | 1 | — | 0520-settings.js |
| quickSheet | 35626 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35648 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35670 | 5 | — | 0530-about.js |
| shareApp | 35676 | 6 | — | 0530-about.js |
| sendFeedback | 35684 | 9 | — | 0530-about.js |
| openAbout | 35693 | 51 | — | 0530-about.js |
| loadLicenses | 35745 | 10 | — | 0530-about.js |
| openLicenses | 35755 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35784 | 1 | — | 0540-pro.js |
| proPrompt | 35790 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35827 | 5 | — | 0540-pro.js |
| openTerms | 35835 | 1 | — | 0540-pro.js |
| cautionLine | 35841 | 4 | — | 0540-pro.js |
| joinSentences | 35846 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35851 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35863 | 1 | — | 0540-pro.js |
| PRO_LINE | 35865 | 24 | — | 0540-pro.js |
| PRO_INFO | 35890 | 32 | — | 0540-pro.js |
| proFeatures | 35926 | 7 | — | 0540-pro.js |
| proIco | 35956 | 6 | — | 0540-pro.js |
| freeFeatures | 35963 | 6 | — | 0540-pro.js |
| openPro | 35969 | 7 | — | 0540-pro.js |
| proStrip | 35980 | 18 | — | 0540-pro.js |
| fillPro | 35998 | 78 | — | 0540-pro.js |
| buyPro | 36076 | 4 | — | 0540-pro.js |
| restorePro | 36080 | 5 | — | 0540-pro.js |
| proChanged | 36086 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36102 | 30 | — | 0550-export.js |
| plainNumber | 36137 | 4 | — | 0550-export.js |
| clearHistImport | 36149 | 4 | histImport | 0550-export.js |
| importHistory | 36153 | 6 | histImport | 0550-export.js |
| csvContext | 36174 | 6 | — | 0550-export.js |
| readContext | 36180 | 13 | — | 0550-export.js |
| mapSnapshot | 36193 | 1 | — | 0550-export.js |
| fitFormOk | 36198 | 1 | — | 0550-export.js |
| histArith | 36199 | 1 | — | 0550-export.js |
| histValueOk | 36200 | 1 | — | 0550-export.js |
| saysExact | 36203 | 1 | — | 0550-export.js |
| keptValueOk | 36204 | 1 | — | 0550-export.js |
| histDec | 36212 | 1 | — | 0550-export.js |
| histKindCell | 36220 | 1 | — | 0550-export.js |
| histValueCell | 36228 | 1 | — | 0550-export.js |
| histSolFits | 36231 | 9 | — | 0550-export.js |
| histValueFits | 36243 | 21 | — | 0550-export.js |
| histToolFromFile | 36268 | 15 | — | 0550-export.js |
| exprForm | 36287 | 1 | — | 0550-export.js |
| histKeyExpr | 36288 | 1 | — | 0550-export.js |
| histFromComma | 36290 | 7 | — | 0550-export.js |
| histFromFile | 36301 | 6 | — | 0550-export.js |
| histExprFromFile | 36310 | 4 | — | 0550-export.js |
| histMinute | 36316 | 1 | — | 0550-export.js |
| histFileSame | 36329 | 23 | — | 0550-export.js |
| histAnswerKey | 36355 | 6 | — | 0550-export.js |
| histSameLine | 36364 | 2 | — | 0550-export.js |
| renumberRead | 36370 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36385 | 6 | — | 0550-export.js |
| parseHistoryFile | 36392 | 94 | — | 0550-export.js |
| histCsvKey | 36511 | 1 | — | 0550-export.js |
| readHistoryFile | 36520 | 85 | histPinned | 0550-export.js |
| historyFileText | 36609 | 1 | — | 0550-export.js |
| exportHistory | 36612 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36643 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36648 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36656 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36666 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36672 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36681 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36699 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36729 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36752 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36759 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36796 | 7 | — | 0570-back-pause.js |
| resetKeys | 36807 | 5 | — | 0570-back-pause.js |
| resetSheet | 36812 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36837 | 12 | — | 0570-back-pause.js |
| undoReady | 36851 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36855 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36857 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36860 | 7 | — | 0570-back-pause.js |
| resetAll | 36867 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36897 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36906 | 23 | — | 0570-back-pause.js |
| defsOf | 36929 | 1 | — | 0570-back-pause.js |
| namesGone | 36931 | 10 | — | 0570-back-pause.js |
| putBackLater | 36944 | 7 | — | 0570-back-pause.js |
| lostSheet | 36953 | 10 | — | 0570-back-pause.js |
| resetUndo | 36963 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37024 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37033 | 4 | — | 0570-back-pause.js |
| plainObj | 37037 | 1 | — | 0570-back-pause.js |
| keptInner | 37039 | 1 | — | 0570-back-pause.js |
| nameOk | 37041 | 1 | — | 0570-back-pause.js |
| textOk | 37042 | 1 | — | 0570-back-pause.js |
| defVarOk | 37043 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37044 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37047 | 2 | — | 0570-back-pause.js |
| backupValue | 37050 | 57 | — | 0570-back-pause.js |
| backupCheck | 37110 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37159 | 4 | — | 0570-back-pause.js |
| utf8Size | 37184 | 10 | — | 0570-back-pause.js |
| megabytes | 37194 | 1 | — | 0570-back-pause.js |
| groupedInt | 37195 | 1 | — | 0570-back-pause.js |
| backupOver | 37197 | 35 | — | 0570-back-pause.js |
| backupData | 37233 | 24 | — | 0570-back-pause.js |
| backupExport | 37257 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37294 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37308 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37326 | 13 | — | 0570-back-pause.js |
| backupArrived | 37340 | 7 | — | 0570-back-pause.js |
| backupSheet | 37348 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37378 | 1 | — | 0570-back-pause.js |
| defineEach | 37380 | 13 | — | 0570-back-pause.js |
| backupApply | 37393 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37444 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37445 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37478 | 3 | — | 0580-boot.js |
| activeSkin | 37481 | 1 | — | 0580-boot.js |
| skinFace | 37483 | 6 | — | 0580-boot.js |
| openSettingAt | 37490 | 8 | — | 0580-boot.js |
| openThemes | 37499 | 5 | — | 0580-boot.js |
| closeSkinTip | 37509 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37510 | 21 | skinTip | 0580-boot.js |
| tellBars | 37534 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37544 | 7 | — | 0580-boot.js |
| addKeyHint | 37552 | 4 | — | 0580-boot.js |
| syncKeyHints | 37556 | 6 | — | 0580-boot.js |
| fitKeyHints | 37564 | 13 | — | 0580-boot.js |
| applyTheme | 37578 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37609 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37633 | 19 | — | 0580-boot.js |
| chooseLanguage | 37655 | 5 | — | 0580-boot.js |
| langAutoLabel | 37661 | 5 | — | 0580-boot.js |
| langAutoNote | 37666 | 1 | — | 0580-boot.js |
| setLanguage | 37667 | 25 | — | 0580-boot.js |
| boot | 37716 | 29 | — | 0580-boot.js |
| startupMark | 37750 | 8 | — | 0580-boot.js |
| startEngine | 37758 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
