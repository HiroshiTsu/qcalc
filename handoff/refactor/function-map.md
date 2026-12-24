# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,714、ページの関数の一番上の関数 1,685、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23707 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31662 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30693 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25099 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5465 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23451 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26537 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32418 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28561 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14243 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35163 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17171 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25751 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22536 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9339 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19844 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33470 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21529 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20614 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17394 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22328 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11749 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30293 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26906 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33219 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16914 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17957 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4923 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16666 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14946 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11917 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28795 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11080 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2318 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27087 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8456 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27216 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30566 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 53 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12964 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37342 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5414 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5414 | 3 | 2 | commit, commitWork |
| skinTip | 37407 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5414 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12355 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12964 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36045 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27999 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35559 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2490 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5414 | 2 | 1 | commitWork |
| flashTimer | 5756 | 2 | 1 | flashRecorded |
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
| shownText | 3902 | 6 | — | 0090-elements-2.js |
| displayResult | 3908 | 6 | — | 0090-elements-2.js |
| copyResultText | 3916 | 5 | — | 0090-elements-2.js |
| latexOf | 3924 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3958 | 20 | — | 0090-elements-2.js |
| ungroupText | 3980 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3986 | 4 | — | 0090-elements-2.js |
| resultText | 3990 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4001 | 40 | — | 0090-elements-2.js |
| supText | 4054 | 1 | — | 0090-elements-2.js |
| topApprox | 4056 | 13 | — | 0090-elements-2.js |
| resultLines | 4070 | 7 | — | 0090-elements-2.js |
| hasUnits | 4078 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4084 | 7 | — | 0090-elements-2.js |
| numberNodes | 4094 | 41 | — | 0090-elements-2.js |
| plainInto | 4136 | 14 | — | 0090-elements-2.js |
| groupText | 4156 | 14 | — | 0090-elements-2.js |
| mathWords | 4174 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4238 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4269 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4306 | 7 | — | 0090-elements-2.js |
| showResult | 4313 | 20 | — | 0090-elements-2.js |
| showReply | 4333 | 1 | — | 0090-elements-2.js |
| fitLines | 4336 | 33 | — | 0090-elements-2.js |
| isMathWord | 4372 | 1 | — | 0090-elements-2.js |
| mathResult | 4375 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4586 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4587 | 6 | — | 0090-elements-2.js |
| argName | 4673 | 8 | — | 0090-elements-2.js |
| argNames | 4681 | 1 | — | 0090-elements-2.js |
| kindText | 4682 | 7 | — | 0090-elements-2.js |
| localMessage | 4691 | 16 | — | 0090-elements-2.js |
| sayable | 4715 | 1 | — | 0090-elements-2.js |
| POLE | 4716 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4717 | 1 | — | 0090-elements-2.js |
| typedCall | 4719 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4723 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4734 | 1 | — | 0100-giac-1.js |
| casKind | 4738 | 4 | — | 0100-giac-1.js |
| lateReply | 4742 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4744 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4755 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4756 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4766 | 7 | — | 0100-giac-1.js |
| casHint | 4774 | 13 | — | 0100-giac-1.js |
| casLoad | 4790 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4794 | 9 | — | 0100-giac-1.js |
| casFailText | 4805 | 1 | — | 0100-giac-1.js |
| casPlain | 4812 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4813 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4818 | 6 | — | 0100-giac-1.js |
| casChecks | 4827 | 1 | — | 0100-giac-1.js |
| casSame | 4828 | 1 | — | 0100-giac-1.js |
| casClose | 4828 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4829 | 1 | — | 0100-giac-1.js |
| casCheck | 4829 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4836 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4866 | 21 | — | 0100-giac-1.js |
| casAngled | 4892 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4898 | 12 | — | 0100-giac-1.js |
| casSigned | 4913 | 9 | — | 0100-giac-1.js |
| casTry | 4923 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 5069 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5092 | 64 | — | 0100-giac-1.js |
| whyNone | 5157 | 6 | — | 0100-giac-1.js |
| topArgs | 5164 | 10 | — | 0100-giac-1.js |
| orderNote | 5176 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5179 | 1 | — | 0100-giac-1.js |
| engineForm | 5180 | 1 | — | 0100-giac-1.js |
| exactAgain | 5191 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5202 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5240 | 15 | — | 0100-giac-1.js |
| quantityName | 5255 | 1 | — | 0100-giac-1.js |
| dimText | 5257 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5269 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5274 | 25 | — | 0100-giac-1.js |
| showPreview | 5307 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5319 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5320 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5321 | 36 | — | 0100-giac-1.js |
| inchHint | 5360 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5371 | 1 | — | 0100-giac-1.js |
| symbolNote | 5374 | 21 | — | 0100-giac-1.js |
| inchNote | 5395 | 11 | — | 0100-giac-1.js |
| cutMessage | 5407 | 6 | — | 0100-giac-1.js |
| later | 5427 | 1 | — | 0100-giac-1.js |
| commit | 5442 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5462 | 3 | — | 0100-giac-1.js |
| commitWork | 5465 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5750 | 1 | — | 0100-giac-1.js |
| keptStale | 5751 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5753 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5757 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5767 | 12 | — | 0100-giac-1.js |
| keepLine | 5779 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5820 | 20 | — | 0100-giac-1.js |
| releaseKept | 5842 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5874 | 1 | — | 0100-giac-1.js |
| keptCut | 5881 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5932 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5957 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5985 | 16 | — | 0100-giac-1.js |
| definitionMade | 6001 | 26 | — | 0100-giac-1.js |
| setInput | 6027 | 12 | — | 0100-giac-1.js |
| hasAns | 6045 | 1 | — | 0110-giac-2.js |
| ansResolved | 6046 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6067 | 7 | — | 0110-giac-2.js |
| announce | 6099 | 7 | — | 0110-giac-2.js |
| formBoxes | 6132 | 1 | — | 0110-giac-2.js |
| cfRow | 6134 | 1 | — | 0110-giac-2.js |
| cfCol | 6135 | 1 | — | 0110-giac-2.js |
| cfOp | 6136 | 1 | — | 0110-giac-2.js |
| cfBig | 6137 | 1 | — | 0110-giac-2.js |
| cfT | 6138 | 1 | — | 0110-giac-2.js |
| cfLbl | 6139 | 1 | — | 0110-giac-2.js |
| textWidth | 6239 | 1 | — | 0110-giac-2.js |
| cfTeX | 6241 | 1 | — | 0110-giac-2.js |
| renderTeX | 6242 | 4 | — | 0110-giac-2.js |
| scanBox | 6250 | 11 | — | 0110-giac-2.js |
| boxText | 6262 | 5 | — | 0110-giac-2.js |
| asUnknown | 6270 | 5 | — | 0110-giac-2.js |
| formUnknown | 6278 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6280 | 9 | — | 0110-giac-2.js |
| formVar | 6290 | 5 | — | 0110-giac-2.js |
| formValue | 6295 | 10 | — | 0110-giac-2.js |
| eqNames | 6306 | 4 | — | 0110-giac-2.js |
| countEq | 6310 | 1 | — | 0110-giac-2.js |
| formProblems | 6312 | 36 | — | 0110-giac-2.js |
| formMissing | 6349 | 9 | — | 0110-giac-2.js |
| openForm | 6359 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6482 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6544 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6568 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6618 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6622 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6657 | 7 | — | 0110-giac-2.js |
| showCellPos | 6664 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6669 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6698 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6708 | 1 | — | 0110-giac-2.js |
| buildEquations | 6709 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6743 | 2 | — | 0110-giac-2.js |
| removeEquation | 6745 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6756 | 6 | — | 0110-giac-2.js |
| eqSide | 6763 | 5 | — | 0110-giac-2.js |
| solveExpr | 6768 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6782 | 4 | — | 0110-giac-2.js |
| closeForm | 6786 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6798 | 4 | — | 0110-giac-2.js |
| focusBox | 6805 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6814 | 11 | — | 0110-giac-2.js |
| formEnter | 6828 | 17 | — | 0110-giac-2.js |
| formChanged | 6845 | 68 | — | 0110-giac-2.js |
| revealResult | 6917 | 14 | — | 0110-giac-2.js |
| formInsert | 6932 | 17 | — | 0110-giac-2.js |
| formCalculate | 6949 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6982 | 8 | — | 0110-giac-2.js |
| formRestore | 6990 | 8 | — | 0110-giac-2.js |
| formRemember | 6999 | 19 | — | 0110-giac-2.js |
| keepDraft | 7021 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7026 | 5 | — | 0110-giac-2.js |
| formStep | 7032 | 14 | — | 0110-giac-2.js |
| formClear | 7046 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7057 | 23 | — | 0110-giac-2.js |
| matrixCells | 7081 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7091 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7104 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7121 | 11 | — | 0110-giac-2.js |
| pasteValue | 7134 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7142 | 10 | — | 0110-giac-2.js |
| pastedValues | 7153 | 12 | — | 0110-giac-2.js |
| pasteText | 7167 | 6 | — | 0110-giac-2.js |
| clipApi | 7176 | 1 | — | 0110-giac-2.js |
| clipShow | 7179 | 4 | — | 0110-giac-2.js |
| clipLook | 7183 | 8 | — | 0110-giac-2.js |
| clipPaste | 7191 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7204 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7271 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7280 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7309 | 27 | — | 0110-giac-2.js |
| parseBlock | 7336 | 17 | — | 0110-giac-2.js |
| formPaste | 7353 | 42 | — | 0110-giac-2.js |
| splitTop | 7397 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7408 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7451 | 9 | — | 0110-giac-2.js |
| hasX | 7466 | 1 | — | 0110-giac-2.js |
| r6 | 7467 | 1 | — | 0110-giac-2.js |
| eqVars | 7468 | 4 | — | 0110-giac-2.js |
| formGraphable | 7472 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7492 | 12 | — | 0110-giac-2.js |
| around | 7504 | 1 | — | 0110-giac-2.js |
| pairText | 7505 | 1 | — | 0110-giac-2.js |
| formGraph | 7506 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7590 | 11 | — | 0120-giac-3.js |
| plotSystem | 7602 | 15 | — | 0120-giac-3.js |
| matrixRows | 7628 | 15 | — | 0120-giac-3.js |
| graphRoute | 7643 | 39 | — | 0120-giac-3.js |
| graphOf | 7682 | 23 | — | 0120-giac-3.js |
| graphLabel | 7706 | 2 | — | 0120-giac-3.js |
| plottable | 7713 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7722 | 1 | — | 0120-giac-3.js |
| beforeClose | 7724 | 4 | — | 0120-giac-3.js |
| selectBox | 7730 | 17 | — | 0120-giac-3.js |
| firstPart | 7749 | 1 | — | 0120-giac-3.js |
| referenceParts | 7763 | 1 | — | 0120-giac-3.js |
| referenceText | 7764 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7765 | 1 | — | 0120-giac-3.js |
| lineRefs | 7767 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7768 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7795 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7816 | 22 | — | 0120-giac-3.js |
| putAns | 7842 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7853 | 1 | — | 0120-giac-3.js |
| isOwnName | 7864 | 1 | — | 0120-giac-3.js |
| ansApart | 7865 | 1 | — | 0120-giac-3.js |
| ansFixed | 7866 | 12 | — | 0120-giac-3.js |
| ansNot | 7878 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7892 | 1 | — | 0120-giac-3.js |
| hasConstant | 7925 | 4 | — | 0120-giac-3.js |
| rowValue | 7930 | 9 | — | 0120-giac-3.js |
| insertText | 7942 | 1 | — | 0120-giac-3.js |
| wrapValue | 7943 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7946 | 7 | — | 0120-giac-3.js |
| roundHowText | 7954 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7960 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7966 | 1 | — | 0120-giac-3.js |
| sureZeros | 7971 | 5 | — | 0120-giac-3.js |
| farFrom | 7977 | 8 | — | 0120-giac-3.js |
| halfUlp | 7986 | 1 | — | 0120-giac-3.js |
| keptValue | 7994 | 8 | — | 0120-giac-3.js |
| applyUnc | 8004 | 1 | — | 0120-giac-3.js |
| settlePM | 8009 | 1 | — | 0120-giac-3.js |
| settleUnc | 8014 | 23 | — | 0120-giac-3.js |
| pmRight | 8054 | 1 | — | 0120-giac-3.js |
| lossKind | 8055 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8070 | 1 | — | 0120-giac-3.js |
| lossFound | 8074 | 18 | — | 0120-giac-3.js |
| settleLoss | 8094 | 35 | — | 0120-giac-3.js |
| lossPreview | 8131 | 6 | — | 0120-giac-3.js |
| decParts | 8139 | 1 | — | 0120-giac-3.js |
| sigDigits | 8141 | 1 | — | 0120-giac-3.js |
| roundSig | 8143 | 1 | — | 0120-giac-3.js |
| decAgree | 8145 | 1 | — | 0120-giac-3.js |
| curPrecision | 8147 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8151 | 1 | — | 0120-giac-3.js |
| ansBack | 8167 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8185 | 1 | — | 0120-giac-3.js |
| bigGet | 8191 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8194 | 1 | — | 0120-giac-3.js |
| bigTried | 8195 | 1 | — | 0120-giac-3.js |
| hpGet | 8196 | 1 | — | 0120-giac-3.js |
| selUnc | 8200 | 5 | — | 0120-giac-3.js |
| lineUsable | 8206 | 1 | — | 0120-giac-3.js |
| refApprox | 8208 | 7 | — | 0120-giac-3.js |
| refineRefs | 8219 | 36 | — | 0120-giac-3.js |
| askExact | 8261 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8269 | 10 | — | 0120-giac-3.js |
| knowSure | 8281 | 26 | — | 0120-giac-3.js |
| sureRefs | 8308 | 6 | — | 0120-giac-3.js |
| lineAgain | 8319 | 1 | — | 0120-giac-3.js |
| ungrouped | 8320 | 1 | — | 0120-giac-3.js |
| bigExact | 8321 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8362 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8374 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8380 | 4 | — | 0120-giac-3.js |
| insertResult | 8385 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8423 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8432 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8434 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8440 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8441 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8449 | 1 | — | 0120-giac-3.js |
| renderHistory | 8457 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8496 | 4 | — | 0120-giac-3.js |
| drawOlder | 8500 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8515 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8519 | 12 | — | 0120-giac-3.js |
| historyItem | 8532 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8595 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8621 | 16 | — | 0120-giac-3.js |
| oneItems | 8644 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8645 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8646 | 11 | — | 0120-giac-3.js |
| oneLines | 8657 | 14 | — | 0120-giac-3.js |
| edgeFade | 8673 | 6 | — | 0120-giac-3.js |
| fadeSel | 8683 | 1 | — | 0120-giac-3.js |
| fadesIn | 8684 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8697 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8709 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8740 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8792 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8793 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8801 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8836 | 1 | — | 0120-giac-3.js |
| historyMenu | 8837 | 93 | — | 0120-giac-3.js |
| functionOfX | 8933 | 8 | — | 0120-giac-3.js |
| outerParens | 8942 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8961 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9020 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9030 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9040 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9053 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9057 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9069 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9071 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9084 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9087 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9107 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9113 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9114 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9121 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9151 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9152 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9156 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9174 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9292 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9339 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9530 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9592 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9627 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9648 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10762 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10776 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10779 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10785 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10786 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10803 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10807 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10808 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10820 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10830 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10892 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10932 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11064 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11106 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11113 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11114 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11126 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11127 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11128 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11129 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11135 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11161 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11172 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11186 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11252 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11294 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11303 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11312 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11321 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11331 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11347 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11356 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11372 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11377 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11389 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11390 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11392 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11395 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11401 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11414 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11415 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11417 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11424 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11442 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11453 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11458 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11472 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11488 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11495 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11503 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11504 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11553 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11555 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11599 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11617 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11625 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11646 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11647 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11660 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11676 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11710 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11724 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11731 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11732 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11744 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11749 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11909 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11919 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11937 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11946 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11967 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11973 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11994 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12000 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12010 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12025 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12057 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12062 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12101 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12131 | 4 | — | 0150-a-line-of-the.js |
| layers | 12135 | 17 | — | 0150-a-line-of-the.js |
| panel | 12154 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12199 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12274 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12282 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12299 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12356 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12361 | 14 | — | 0160-examples.js |
| runStarter | 12375 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12385 | 1 | — | 0160-examples.js |
| useExample | 12527 | 5 | — | 0160-examples.js |
| openExamples | 12532 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12566 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12606 | 7 | — | 0170-catalogs.js |
| catName | 12650 | 1 | — | 0170-catalogs.js |
| openCatalog | 12803 | 68 | — | 0170-catalogs.js |
| localName | 12876 | 8 | — | 0170-catalogs.js |
| catalogRow | 12884 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12924 | 6 | — | 0170-catalogs.js |
| argSep | 12932 | 1 | — | 0170-catalogs.js |
| syntaxText | 12933 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12944 | 4 | — | 0170-catalogs.js |
| useItem | 12948 | 5 | — | 0170-catalogs.js |
| unitText | 12990 | 5 | — | 0170-catalogs.js |
| loadSugData | 12995 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13002 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13030 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13046 | 15 | — | 0170-catalogs.js |
| unitsIn | 13063 | 14 | — | 0170-catalogs.js |
| unitNote | 13077 | 1 | — | 0170-catalogs.js |
| conversionChips | 13115 | 13 | — | 0170-catalogs.js |
| nameChips | 13130 | 40 | — | 0170-catalogs.js |
| unitCategory | 13171 | 4 | — | 0170-catalogs.js |
| showSuggest | 13175 | 11 | — | 0170-catalogs.js |
| applySuggest | 13187 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13214 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13256 | 62 | — | 0170-catalogs.js |
| argContext | 13324 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13342 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13379 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13411 | 1 | — | 0180-plot.js |
| topParts | 13413 | 12 | — | 0180-plot.js |
| topEquals | 13426 | 9 | — | 0180-plot.js |
| polarText | 13436 | 1 | — | 0180-plot.js |
| lineItems | 13438 | 28 | — | 0180-plot.js |
| equal2dKey | 13470 | 1 | — | 0180-plot.js |
| equal2dFor | 13471 | 9 | — | 0180-plot.js |
| plotItems | 13480 | 7 | — | 0180-plot.js |
| itemDefines | 13490 | 1 | — | 0180-plot.js |
| boxKind | 13505 | 1 | — | 0180-plot.js |
| tRange | 13507 | 1 | — | 0180-plot.js |
| sampleCurve | 13509 | 28 | — | 0180-plot.js |
| marchCells | 13539 | 48 | — | 0180-plot.js |
| gridAxis | 13587 | 1 | — | 0180-plot.js |
| computeImplicit | 13589 | 50 | — | 0180-plot.js |
| implicitWindow | 13640 | 8 | — | 0180-plot.js |
| shownExpr | 13651 | 1 | — | 0180-plot.js |
| setItems | 13652 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13692 | 1 | — | 0190-sliders.js |
| fkLetters | 13695 | 4 | — | 0190-sliders.js |
| sliderLetters | 13699 | 10 | — | 0190-sliders.js |
| withSliders | 13710 | 4 | — | 0190-sliders.js |
| sliderOf | 13717 | 9 | — | 0190-sliders.js |
| sliderSet | 13726 | 5 | — | 0190-sliders.js |
| sliderValues | 13731 | 5 | — | 0190-sliders.js |
| sliderShown | 13736 | 1 | — | 0190-sliders.js |
| sliderBox | 13739 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13867 | 22 | — | 0190-sliders.js |
| sliderGif | 13891 | 39 | — | 0190-sliders.js |
| frameWithBand | 13931 | 12 | — | 0190-sliders.js |
| closedCurve | 13945 | 6 | — | 0190-sliders.js |
| selfCrossings | 13957 | 35 | — | 0190-sliders.js |
| crossesItself | 13992 | 38 | — | 0190-sliders.js |
| polarCover | 14039 | 40 | — | 0190-sliders.js |
| overlapShare | 14079 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14119 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14150 | 1 | — | 0190-sliders.js |
| curveValue | 14151 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14169 | 23 | — | 0190-sliders.js |
| computeCurves | 14192 | 12 | — | 0190-sliders.js |
| curvesBox | 14205 | 8 | — | 0190-sliders.js |
| drawCurves | 14213 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14233 | 10 | — | 0190-sliders.js |
| openPlot | 14243 | 212 | — | 0190-sliders.js |
| openPlotWith | 14463 | 30 | — | 0190-sliders.js |
| askEngine | 14498 | 4 | — | 0190-sliders.js |
| askNumber | 14507 | 4 | — | 0190-sliders.js |
| askText | 14513 | 1 | — | 0190-sliders.js |
| withoutC | 14517 | 8 | — | 0190-sliders.js |
| applyPending | 14526 | 45 | — | 0190-sliders.js |
| compute | 14571 | 98 | — | 0190-sliders.js |
| autoView | 14669 | 50 | — | 0190-sliders.js |
| ctlRoom | 14720 | 4 | — | 0190-sliders.js |
| withoutRoom | 14725 | 5 | — | 0190-sliders.js |
| gifRoom | 14731 | 5 | — | 0190-sliders.js |
| niceStep | 14736 | 6 | — | 0190-sliders.js |
| fmt | 14743 | 7 | — | 0190-sliders.js |
| gridValues | 14752 | 8 | — | 0190-sliders.js |
| viewOk | 14761 | 4 | — | 0190-sliders.js |
| draw | 14765 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14876 | 27 | — | 0190-sliders.js |
| shortValue | 14905 | 10 | — | 0190-sliders.js |
| zoom | 14915 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14946 | 134 | — | 0190-sliders.js |
| showPoint | 15080 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15106 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15154 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15155 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15160 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15176 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15180 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15181 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15196 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15225 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15235 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15256 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15308 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15312 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15313 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15315 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15319 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15330 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15341 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15351 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15377 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15393 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15414 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15428 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15447 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15467 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15480 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15507 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15509 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15514 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15535 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15537 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15557 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15580 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15586 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15593 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15612 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15643 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15655 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15668 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15670 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15675 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15681 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15682 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15684 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15685 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15692 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15703 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15731 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15799 | 62 | — | 0230-area.js |
| syncAreaBox | 15862 | 8 | — | 0230-area.js |
| setAreaOpen | 15872 | 11 | — | 0230-area.js |
| revToggled | 15885 | 11 | — | 0230-area.js |
| revFailed | 15904 | 6 | — | 0230-area.js |
| revLit | 15910 | 1 | — | 0230-area.js |
| revTo3d | 15911 | 25 | — | 0230-area.js |
| revHint | 15938 | 13 | — | 0230-area.js |
| revReady | 15953 | 7 | — | 0230-area.js |
| buildShapes | 15964 | 27 | — | 0230-area.js |
| buildShapes2d | 15991 | 1 | — | 0230-area.js |
| drawShape2d | 15994 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16006 | 23 | — | 0230-area.js |
| areaG | 16029 | 1 | — | 0230-area.js |
| areaTyped | 16033 | 1 | — | 0230-area.js |
| areaPairChanged | 16034 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16106 | 16 | — | 0230-area.js |
| findCrossings | 16126 | 35 | — | 0230-area.js |
| crossingsOver | 16164 | 12 | — | 0230-area.js |
| niceNumber | 16178 | 14 | — | 0230-area.js |
| short | 16192 | 1 | — | 0230-area.js |
| splitRoots | 16194 | 8 | — | 0230-area.js |
| computeArea | 16205 | 11 | — | 0230-area.js |
| areaNotDrawn | 16217 | 10 | — | 0230-area.js |
| areaKey | 16228 | 4 | — | 0230-area.js |
| showAreaMode | 16232 | 7 | — | 0230-area.js |
| setAreaMode | 16239 | 11 | — | 0230-area.js |
| revealArea | 16251 | 9 | — | 0230-area.js |
| computeAreaOnly | 16261 | 75 | — | 0230-area.js |
| seriesY | 16338 | 11 | — | 0230-area.js |
| drawArea | 16349 | 88 | — | 0230-area.js |
| fmtK | 16438 | 5 | — | 0230-area.js |
| revState | 16444 | 4 | — | 0230-area.js |
| revUndoable | 16448 | 12 | — | 0230-area.js |
| revRestore | 16460 | 7 | — | 0230-area.js |
| revOpen | 16468 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16487 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16488 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16490 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16495 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16507 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16510 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16525 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16559 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16566 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16574 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16595 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16605 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16609 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16664 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16666 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16804 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16831 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16914 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17060 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17092 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17105 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17121 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17122 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17124 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17136 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17149 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17156 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17160 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17171 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17377 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17394 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17559 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17577 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17580 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17604 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17624 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17631 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17656 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17669 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17735 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17848 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17883 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17896 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17926 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17948 | 1 | — | 0260-volume.js |
| shapeTo3d | 17950 | 7 | — | 0260-volume.js |
| buildVolume3d | 17957 | 143 | — | 0260-volume.js |
| volumeAuto | 18102 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18114 | 6 | — | 0260-volume.js |
| drawSphere | 18122 | 26 | — | 0260-volume.js |
| clearVolume | 18149 | 8 | — | 0260-volume.js |
| setVolumeShade | 18159 | 15 | — | 0260-volume.js |
| solidNow | 18182 | 7 | — | 0260-volume.js |
| showSolidValues | 18189 | 17 | — | 0260-volume.js |
| solidRefresh | 18207 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18212 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18219 | 30 | — | 0260-volume.js |
| volumeSetup | 18250 | 10 | — | 0260-volume.js |
| realRegion | 18270 | 10 | — | 0260-volume.js |
| findRealRegion | 18280 | 58 | — | 0260-volume.js |
| signChanges | 18339 | 9 | — | 0260-volume.js |
| polar | 18348 | 1 | — | 0260-volume.js |
| regionExpr | 18351 | 6 | — | 0260-volume.js |
| regionNumeric | 18359 | 10 | — | 0260-volume.js |
| regionDigits | 18370 | 1 | — | 0260-volume.js |
| regionExact | 18376 | 1 | — | 0260-volume.js |
| regionIntegral | 18379 | 9 | — | 0260-volume.js |
| aboutValue | 18389 | 1 | — | 0260-volume.js |
| computeVolume | 18392 | 32 | — | 0260-volume.js |
| encOffer | 18427 | 9 | — | 0260-volume.js |
| computeSurface | 18438 | 64 | — | 0260-volume.js |
| encD | 18525 | 1 | — | 0260-volume.js |
| encGrid | 18527 | 5 | — | 0260-volume.js |
| encParts | 18533 | 22 | — | 0260-volume.js |
| encEdge | 18557 | 14 | — | 0260-volume.js |
| nearSimples | 18572 | 12 | — | 0260-volume.js |
| nearSimple | 18584 | 1 | — | 0260-volume.js |
| shiftSq | 18586 | 1 | — | 0260-volume.js |
| encValues | 18588 | 1 | — | 0260-volume.js |
| encRound | 18590 | 39 | — | 0260-volume.js |
| encRect | 18631 | 33 | — | 0260-volume.js |
| encSum | 18666 | 28 | — | 0260-volume.js |
| encNumeric | 18696 | 6 | — | 0260-volume.js |
| encText | 18703 | 12 | — | 0260-volume.js |
| encExpr | 18717 | 13 | — | 0260-volume.js |
| encIntegral | 18732 | 20 | — | 0260-volume.js |
| encRegion | 18755 | 34 | — | 0260-volume.js |
| computeEnclosed | 18790 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18880 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18881 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18894 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18906 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18927 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18929 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19029 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19102 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19119 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19119 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19121 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19128 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19143 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19151 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19157 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19191 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19201 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19213 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19297 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19303 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19312 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19391 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19393 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19402 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19427 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19458 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19524 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19544 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19557 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19568 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19569 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19575 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19633 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19634 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19634 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19635 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19636 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19637 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19638 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19675 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19689 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19690 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19696 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19720 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19729 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19764 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19771 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19774 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19781 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19799 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19805 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19831 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19838 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19843 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19844 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20032 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20045 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20095 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20103 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20119 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20153 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20171 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20172 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20179 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20185 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20197 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20202 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20217 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20236 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20257 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20307 | 10 | — | 0290-3d-plot-1.js |
| labText | 20318 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20321 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20322 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20333 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20348 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20353 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20372 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20387 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20416 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20418 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20420 | 1 | — | 0290-3d-plot-1.js |
| digits | 20422 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20432 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20436 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20443 | 29 | — | 0290-3d-plot-1.js |
| digText | 20473 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20482 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20484 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20486 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20490 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20502 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20582 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20591 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20607 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20614 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20787 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20814 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20843 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20864 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20876 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20889 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20902 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20960 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20963 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20992 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21070 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21101 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21142 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21187 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21194 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21200 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21209 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21214 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21220 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21221 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21222 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21226 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21227 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21228 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21236 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21288 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21312 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21369 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21399 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21432 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21456 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21463 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21522 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21529 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21740 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21759 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21802 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21805 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21806 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21808 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21812 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21818 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21933 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21982 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22002 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22137 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22150 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22207 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22328 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22493 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22536 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22737 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22758 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22760 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22771 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22790 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22821 | 1 | — | 0310-3d-plot-3.js |
| pp | 22823 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22826 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22833 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22843 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22850 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22888 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22928 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22936 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22943 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22973 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22975 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22982 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22999 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23013 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23088 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23203 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23273 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23302 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23355 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23380 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23439 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23451 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23703 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23707 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24494 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24507 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24528 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24559 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24779 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24780 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24782 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24791 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24792 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24794 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24797 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24798 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24804 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24815 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24816 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24829 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24862 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24876 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24896 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24919 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24943 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24964 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24979 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24999 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25025 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25036 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25060 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25073 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25099 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25636 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25642 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25644 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25663 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25721 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25725 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25731 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25739 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25751 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25957 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25960 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25963 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25964 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25965 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25991 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25998 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26010 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26019 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26039 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26062 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26068 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26072 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26091 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26129 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26173 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26207 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26209 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26210 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26216 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26218 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26230 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26243 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26255 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26266 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26285 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26298 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26320 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26327 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26339 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26344 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26389 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26417 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26432 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26469 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26537 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26757 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26782 | 14 | — | 0380-user-definitions.js |
| noteNames | 26797 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26816 | 8 | — | 0380-user-definitions.js |
| noArgument | 26825 | 1 | — | 0380-user-definitions.js |
| savedForm | 26827 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26832 | 30 | — | 0380-user-definitions.js |
| renameDef | 26866 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26877 | 5 | — | 0380-user-definitions.js |
| defsNow | 26883 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26889 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26905 | 1 | — | 0380-user-definitions.js |
| openDefs | 26906 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27061 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27069 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27088 | 9 | — | 0390-exchange-rates.js |
| openRates | 27097 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27132 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27142 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27143 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27152 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27163 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27173 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27217 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27238 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27250 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27263 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27276 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27277 | 28 | — | 0400-history-search-selection.js |
| selKey | 27310 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27311 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27335 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27360 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27368 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27397 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27405 | 12 | — | 0400-history-search-selection.js |
| selMore | 27417 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27490 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27495 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27507 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27508 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27524 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27533 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27559 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27585 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27599 | 7 | — | 0410-memory-keys.js |
| showMemory | 27606 | 10 | — | 0410-memory-keys.js |
| memOp | 27622 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27640 | 3 | — | 0410-memory-keys.js |
| memAdd | 27645 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27714 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27728 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27733 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27750 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27760 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27766 | 5 | — | 0420-what-is-new.js |
| closeNews | 27773 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27774 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27830 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27853 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27854 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27857 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27868 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27870 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27899 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27909 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27914 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27923 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27973 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27975 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27991 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28000 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28009 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28027 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28049 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28067 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28076 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28093 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28096 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28102 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28111 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28121 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28132 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28156 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28177 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28178 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28192 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28198 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28204 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28219 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28323 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28330 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28358 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28364 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28373 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28380 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28387 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28389 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28395 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28400 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28405 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28406 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28407 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28416 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28421 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28432 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28439 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28463 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28466 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28483 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28514 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28521 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28524 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28527 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28531 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28542 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28561 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28780 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28798 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28800 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28808 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28811 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28820 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28827 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28834 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28862 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28863 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28867 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28879 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28893 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28955 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28988 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29076 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29089 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 29122 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29186 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29188 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29226 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29233 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29235 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29236 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29238 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29238 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29240 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29242 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29245 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29249 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29249 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29252 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29253 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29255 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29257 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29270 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29274 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29275 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29279 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29338 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29348 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29358 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29456 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29530 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29579 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29653 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29693 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29699 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29757 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29764 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29766 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29786 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29787 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29788 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29790 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29793 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29794 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29840 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29855 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29859 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29865 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29871 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29917 | 1 | — | 0450-conversion.js |
| fuelFrom | 29918 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29921 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29940 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29942 | 5 | — | 0460-statistics-1.js |
| statNum | 29948 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29963 | 5 | — | 0460-statistics-1.js |
| statVal | 29972 | 4 | — | 0460-statistics-1.js |
| statPlain | 29984 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29995 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30007 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30019 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30032 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30039 | 4 | — | 0460-statistics-1.js |
| statMedian | 30049 | 1 | — | 0460-statistics-1.js |
| statSum | 30053 | 5 | — | 0460-statistics-1.js |
| statOne | 30059 | 17 | — | 0460-statistics-1.js |
| allSame | 30079 | 1 | — | 0460-statistics-1.js |
| statLine | 30082 | 17 | — | 0460-statistics-1.js |
| statR2 | 30101 | 10 | — | 0460-statistics-1.js |
| statModels | 30112 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30229 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30242 | 21 | — | 0460-statistics-1.js |
| slipKey | 30291 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30293 | 155 | — | 0460-statistics-1.js |
| importDecode | 30463 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30480 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30501 | 7 | — | 0460-statistics-1.js |
| importParse | 30509 | 33 | — | 0460-statistics-1.js |
| importFailText | 30542 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30553 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30568 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30643 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30667 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30673 | 2 | — | 0460-statistics-1.js |
| noteWord | 30677 | 1 | — | 0460-statistics-1.js |
| noteUses | 30679 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30693 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31367 | 9 | — | 0460-statistics-1.js |
| DISTS | 31377 | 7 | — | 0460-statistics-1.js |
| distCheck | 31386 | 7 | — | 0460-statistics-1.js |
| distPdf | 31394 | 14 | — | 0460-statistics-1.js |
| distMoments | 31429 | 7 | — | 0470-statistics-2.js |
| distRange | 31436 | 8 | — | 0470-statistics-2.js |
| distExpr | 31450 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31467 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31510 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31538 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31554 | 8 | — | 0470-statistics-2.js |
| tickNum | 31562 | 1 | — | 0470-statistics-2.js |
| binStep | 31566 | 10 | — | 0470-statistics-2.js |
| statPoly | 31577 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31598 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31600 | 1 | — | 0470-statistics-2.js |
| statsNow | 31606 | 1 | — | 0470-statistics-2.js |
| statsWith | 31613 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31625 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31648 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31662 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32404 | 5 | — | 0470-statistics-2.js |
| convertPane | 32411 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32418 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32842 | 1 | — | 0480-tools-1.js |
| toolMatches | 32843 | 6 | — | 0480-tools-1.js |
| toolTexts | 32854 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32867 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32876 | 4 | — | 0480-tools-1.js |
| toolMoment | 32885 | 1 | — | 0480-tools-1.js |
| toolCopy | 32886 | 1 | — | 0480-tools-1.js |
| toolKeep | 32887 | 1 | — | 0480-tools-1.js |
| toolMemo | 32889 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32890 | 1 | — | 0480-tools-1.js |
| itApi | 32891 | 8 | — | 0480-tools-1.js |
| loadCAD | 32900 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32906 | 4 | — | 0480-tools-1.js |
| cadApi | 32910 | 12 | — | 0480-tools-1.js |
| openCAD | 32922 | 4 | — | 0480-tools-1.js |
| pickCad | 32928 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32953 | 8 | — | 0480-tools-1.js |
| cadArrived | 32961 | 26 | — | 0480-tools-1.js |
| loadAR | 32988 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32991 | 4 | — | 0480-tools-1.js |
| arApi | 32997 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33004 | 3 | — | 0480-tools-1.js |
| loadTech | 33010 | 4 | — | 0480-tools-1.js |
| jsonOf | 33014 | 1 | — | 0480-tools-1.js |
| techApi | 33015 | 23 | — | 0480-tools-1.js |
| openTech | 33038 | 3 | — | 0480-tools-1.js |
| openToolLine | 33042 | 1 | — | 0480-tools-1.js |
| itKindOf | 33047 | 15 | — | 0480-tools-1.js |
| itWork | 33062 | 4 | — | 0480-tools-1.js |
| itPreview | 33067 | 8 | — | 0480-tools-1.js |
| itCommit | 33076 | 11 | — | 0480-tools-1.js |
| updateItBand | 33090 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33106 | 3 | — | 0480-tools-1.js |
| useTool | 33109 | 11 | — | 0480-tools-1.js |
| toolRow | 33120 | 5 | — | 0480-tools-1.js |
| openTools | 33125 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33191 | 2 | — | 0480-tools-1.js |
| PV | 33194 | 23 | — | 0480-tools-1.js |
| PHYS | 33219 | 144 | — | 0480-tools-1.js |
| sigDigits | 33364 | 8 | — | 0480-tools-1.js |
| sigRound | 33374 | 13 | — | 0480-tools-1.js |
| unitShow | 33388 | 1 | — | 0480-tools-1.js |
| supNum | 33389 | 1 | — | 0480-tools-1.js |
| unitDim | 33392 | 8 | — | 0480-tools-1.js |
| closedExpr | 33403 | 1 | — | 0480-tools-1.js |
| physValue | 33404 | 16 | — | 0480-tools-1.js |
| physParse | 33421 | 6 | — | 0480-tools-1.js |
| physSolve | 33428 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33470 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33665 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33666 | 1 | — | 0480-tools-1.js |
| prRng | 33669 | 5 | — | 0480-tools-1.js |
| prGcd | 33674 | 1 | — | 0480-tools-1.js |
| prQ | 33675 | 1 | — | 0480-tools-1.js |
| prQtext | 33676 | 1 | — | 0480-tools-1.js |
| prPoly | 33679 | 9 | — | 0480-tools-1.js |
| prMake | 33689 | 75 | — | 0480-tools-1.js |
| prSteps | 33765 | 1 | — | 0480-tools-1.js |
| prAsk | 33766 | 6 | — | 0480-tools-1.js |
| prAnswer | 33773 | 8 | — | 0480-tools-1.js |
| prParts | 33782 | 7 | — | 0480-tools-1.js |
| prJudge | 33790 | 23 | — | 0480-tools-1.js |
| prHint | 33814 | 11 | — | 0480-tools-1.js |
| prRedo | 33825 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33826 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33827 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33831 | 2 | — | 0480-tools-1.js |
| prIsIT | 33833 | 1 | — | 0480-tools-1.js |
| prSub | 33834 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33835 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33836 | 76 | — | 0480-tools-1.js |
| prAskIT | 33912 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33938 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33950 | 18 | — | 0480-tools-1.js |
| prHintIT | 33969 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33997 | 32 | — | 0480-tools-1.js |
| itGoName | 34145 | 6 | — | 0490-tools-2.js |
| itGo | 34151 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34156 | 23 | — | 0490-tools-2.js |
| openITIndex | 34179 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34193 | 13 | — | 0490-tools-2.js |
| prPrint | 34206 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34216 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34326 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34410 | 1 | — | 0490-tools-2.js |
| cardOf | 34419 | 1 | — | 0490-tools-2.js |
| levelName | 34420 | 1 | — | 0490-tools-2.js |
| openLearn | 34421 | 30 | — | 0490-tools-2.js |
| cardGraph | 34452 | 37 | — | 0490-tools-2.js |
| cardExample | 34493 | 18 | — | 0490-tools-2.js |
| cardSection | 34511 | 1 | — | 0490-tools-2.js |
| symLearned | 34528 | 1 | — | 0490-tools-2.js |
| symDictInto | 34529 | 25 | — | 0490-tools-2.js |
| symExample | 34558 | 7 | — | 0490-tools-2.js |
| symSlider | 34566 | 28 | — | 0490-tools-2.js |
| openSymCard | 34595 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34622 | 33 | — | 0490-tools-2.js |
| openCard | 34656 | 34 | — | 0490-tools-2.js |
| autoArgs | 34691 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34692 | 27 | — | 0490-tools-2.js |
| keyWhere | 34723 | 8 | — | 0490-tools-2.js |
| howShown | 34731 | 1 | — | 0490-tools-2.js |
| howGo | 34732 | 1 | — | 0490-tools-2.js |
| howRow | 34733 | 9 | — | 0490-tools-2.js |
| cardForLine | 34743 | 24 | — | 0490-tools-2.js |
| cardKeys | 34768 | 1 | — | 0490-tools-2.js |
| cardHow | 34773 | 7 | — | 0490-tools-2.js |
| lsE | 34781 | 1 | — | 0490-tools-2.js |
| lsS | 34782 | 1 | — | 0490-tools-2.js |
| ownText | 34784 | 1 | — | 0490-tools-2.js |
| lessonFill | 34795 | 10 | — | 0490-tools-2.js |
| prHow | 34807 | 1 | — | 0490-tools-2.js |
| unitSheet | 34810 | 10 | — | 0490-tools-2.js |
| newestLine | 34823 | 1 | — | 0490-tools-2.js |
| openToolId | 34824 | 1 | — | 0490-tools-2.js |
| open3dTry | 34825 | 7 | — | 0490-tools-2.js |
| needLine | 34832 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34833 | 36 | — | 0490-tools-2.js |
| openAppCard | 34869 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34888 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34893 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34901 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34913 | 8 | — | 0500-lists.js |
| openLists | 34921 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34945 | 2 | — | 0510-result-actions.js |
| copyActs | 34947 | 1 | — | 0510-result-actions.js |
| valueSheet | 34948 | 6 | — | 0510-result-actions.js |
| resultSheet | 34962 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34975 | 7 | — | 0510-result-actions.js |
| keepResult | 34989 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35163 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35371 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35413 | 1 | — | 0520-settings.js |
| updateChips | 35414 | 12 | — | 0520-settings.js |
| fitBar | 35434 | 6 | — | 0520-settings.js |
| fitEntry | 35459 | 25 | — | 0520-settings.js |
| fieldInSight | 35486 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35496 | 10 | — | 0520-settings.js |
| precisionOther | 35507 | 6 | — | 0520-settings.js |
| cycle | 35513 | 7 | — | 0520-settings.js |
| quickNow | 35524 | 1 | — | 0520-settings.js |
| quickSheet | 35525 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35547 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35569 | 5 | — | 0530-about.js |
| shareApp | 35575 | 6 | — | 0530-about.js |
| sendFeedback | 35583 | 9 | — | 0530-about.js |
| openAbout | 35592 | 51 | — | 0530-about.js |
| loadLicenses | 35644 | 10 | — | 0530-about.js |
| openLicenses | 35654 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35683 | 1 | — | 0540-pro.js |
| proPrompt | 35689 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35726 | 5 | — | 0540-pro.js |
| openTerms | 35734 | 1 | — | 0540-pro.js |
| cautionLine | 35740 | 4 | — | 0540-pro.js |
| joinSentences | 35745 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35750 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35762 | 1 | — | 0540-pro.js |
| PRO_LINE | 35764 | 24 | — | 0540-pro.js |
| PRO_INFO | 35789 | 32 | — | 0540-pro.js |
| proFeatures | 35825 | 7 | — | 0540-pro.js |
| proIco | 35855 | 6 | — | 0540-pro.js |
| freeFeatures | 35862 | 6 | — | 0540-pro.js |
| openPro | 35868 | 7 | — | 0540-pro.js |
| proStrip | 35879 | 18 | — | 0540-pro.js |
| fillPro | 35897 | 78 | — | 0540-pro.js |
| buyPro | 35975 | 4 | — | 0540-pro.js |
| restorePro | 35979 | 5 | — | 0540-pro.js |
| proChanged | 35985 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36001 | 30 | — | 0550-export.js |
| plainNumber | 36036 | 4 | — | 0550-export.js |
| clearHistImport | 36048 | 4 | histImport | 0550-export.js |
| importHistory | 36052 | 6 | histImport | 0550-export.js |
| csvContext | 36073 | 6 | — | 0550-export.js |
| readContext | 36079 | 13 | — | 0550-export.js |
| mapSnapshot | 36092 | 1 | — | 0550-export.js |
| fitFormOk | 36097 | 1 | — | 0550-export.js |
| histArith | 36098 | 1 | — | 0550-export.js |
| histValueOk | 36099 | 1 | — | 0550-export.js |
| saysExact | 36102 | 1 | — | 0550-export.js |
| keptValueOk | 36103 | 1 | — | 0550-export.js |
| histDec | 36111 | 1 | — | 0550-export.js |
| histKindCell | 36119 | 1 | — | 0550-export.js |
| histValueCell | 36127 | 1 | — | 0550-export.js |
| histSolFits | 36130 | 9 | — | 0550-export.js |
| histValueFits | 36142 | 21 | — | 0550-export.js |
| histToolFromFile | 36167 | 15 | — | 0550-export.js |
| exprForm | 36186 | 1 | — | 0550-export.js |
| histKeyExpr | 36187 | 1 | — | 0550-export.js |
| histFromComma | 36189 | 7 | — | 0550-export.js |
| histFromFile | 36200 | 6 | — | 0550-export.js |
| histExprFromFile | 36209 | 4 | — | 0550-export.js |
| histMinute | 36215 | 1 | — | 0550-export.js |
| histFileSame | 36228 | 23 | — | 0550-export.js |
| histAnswerKey | 36254 | 6 | — | 0550-export.js |
| histSameLine | 36263 | 2 | — | 0550-export.js |
| renumberRead | 36269 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36284 | 6 | — | 0550-export.js |
| parseHistoryFile | 36291 | 94 | — | 0550-export.js |
| histCsvKey | 36410 | 1 | — | 0550-export.js |
| readHistoryFile | 36419 | 85 | histPinned | 0550-export.js |
| historyFileText | 36508 | 1 | — | 0550-export.js |
| exportHistory | 36511 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36542 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36547 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36555 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36565 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36571 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36580 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36598 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36628 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36651 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36658 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36695 | 7 | — | 0570-back-pause.js |
| resetKeys | 36706 | 5 | — | 0570-back-pause.js |
| resetSheet | 36711 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36736 | 12 | — | 0570-back-pause.js |
| undoReady | 36750 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36754 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36756 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36759 | 7 | — | 0570-back-pause.js |
| resetAll | 36766 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36796 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36805 | 23 | — | 0570-back-pause.js |
| defsOf | 36828 | 1 | — | 0570-back-pause.js |
| namesGone | 36830 | 10 | — | 0570-back-pause.js |
| putBackLater | 36843 | 7 | — | 0570-back-pause.js |
| lostSheet | 36852 | 10 | — | 0570-back-pause.js |
| resetUndo | 36862 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36923 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36932 | 4 | — | 0570-back-pause.js |
| plainObj | 36936 | 1 | — | 0570-back-pause.js |
| keptInner | 36938 | 1 | — | 0570-back-pause.js |
| nameOk | 36940 | 1 | — | 0570-back-pause.js |
| textOk | 36941 | 1 | — | 0570-back-pause.js |
| defVarOk | 36942 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36943 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36946 | 2 | — | 0570-back-pause.js |
| backupValue | 36949 | 57 | — | 0570-back-pause.js |
| backupCheck | 37009 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37058 | 4 | — | 0570-back-pause.js |
| utf8Size | 37083 | 10 | — | 0570-back-pause.js |
| megabytes | 37093 | 1 | — | 0570-back-pause.js |
| groupedInt | 37094 | 1 | — | 0570-back-pause.js |
| backupOver | 37096 | 35 | — | 0570-back-pause.js |
| backupData | 37132 | 24 | — | 0570-back-pause.js |
| backupExport | 37156 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37193 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37207 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37225 | 13 | — | 0570-back-pause.js |
| backupArrived | 37239 | 7 | — | 0570-back-pause.js |
| backupSheet | 37247 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37277 | 1 | — | 0570-back-pause.js |
| defineEach | 37279 | 13 | — | 0570-back-pause.js |
| backupApply | 37292 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37343 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37344 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37377 | 3 | — | 0580-boot.js |
| activeSkin | 37380 | 1 | — | 0580-boot.js |
| skinFace | 37382 | 6 | — | 0580-boot.js |
| openSettingAt | 37389 | 8 | — | 0580-boot.js |
| openThemes | 37398 | 5 | — | 0580-boot.js |
| closeSkinTip | 37408 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37409 | 21 | skinTip | 0580-boot.js |
| tellBars | 37433 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37443 | 7 | — | 0580-boot.js |
| addKeyHint | 37451 | 4 | — | 0580-boot.js |
| syncKeyHints | 37455 | 6 | — | 0580-boot.js |
| fitKeyHints | 37463 | 13 | — | 0580-boot.js |
| applyTheme | 37477 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37508 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37532 | 19 | — | 0580-boot.js |
| chooseLanguage | 37554 | 5 | — | 0580-boot.js |
| langAutoLabel | 37560 | 5 | — | 0580-boot.js |
| langAutoNote | 37565 | 1 | — | 0580-boot.js |
| setLanguage | 37566 | 25 | — | 0580-boot.js |
| boot | 37615 | 29 | — | 0580-boot.js |
| startupMark | 37649 | 8 | — | 0580-boot.js |
| startEngine | 37657 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
