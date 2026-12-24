# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,684、ページの関数の一番上の関数 1,684、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23678 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31633 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30664 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25070 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5450 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23422 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26508 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32389 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28532 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14214 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35134 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17142 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25722 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22507 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9320 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19815 | 187 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 33441 | 187 | tools | 0480-tools-1.js |
| surfacePaint | 21500 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20585 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17365 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22299 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11730 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30264 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26877 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 33190 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16885 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17928 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4923 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16637 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14917 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11898 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1818 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2813 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28766 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11061 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1825 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2317 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2553 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 27058 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8437 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2778 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27187 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30537 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1822 | 54 | 2 | keepLine, releaseKept |
| histSel | 1800 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1827 | 8 | 2 | liveCell, liveCellOff |
| page | 2109 | 7 | 2 | setPage, settingsChanged |
| sugData | 12945 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1802 | 5 | 2 | memAdd, memOp |
| backupTip | 37312 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1800 | 4 | 2 | closeNews, showNews |
| fromBand | 1828 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5414 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5414 | 3 | 2 | commit, commitWork |
| skinTip | 37377 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1800 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1827 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1898 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1826 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5414 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12336 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12945 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36015 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3519 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2361 | 6 | 1 | foldKeys |
| dualKeys | 2317 | 5 | 1 | applyDualKeys |
| histTouching | 1841 | 4 | 1 | histTouchEnd |
| rpnKeys | 2272 | 4 | 1 | buildKeypad |
| digitsSeen | 27970 | 4 | 1 | digitsMark |
| histReveal | 1831 | 3 | 1 | revealHistLine |
| pinch | 1958 | 3 | 1 | bindPinch |
| engineName | 35529 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1826 | 2 | 1 | showPreview |
| progEl | 2489 | 2 | 1 | progBand |
| rpnEl | 2688 | 2 | 1 | rpnPaint |
| previewTimer | 3519 | 2 | 1 | exprChanged |
| busyTimer | 5414 | 2 | 1 | commitWork |
| flashTimer | 5737 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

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
| makeKey | 2134 | 45 | — | 0080-elements-1.js |
| bindPress | 2182 | 25 | — | 0080-elements-1.js |
| openVarPop | 2210 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2222 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2228 | 1 | — | 0080-elements-1.js |
| symPage | 2232 | 23 | — | 0080-elements-1.js |
| symFields | 2256 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2273 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2319 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2342 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2343 | 12 | — | 0080-elements-1.js |
| foldKeys | 2362 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2378 | 35 | — | 0080-elements-1.js |
| setPage | 2413 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2426 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2439 | 9 | — | 0080-elements-1.js |
| progOn | 2459 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2460 | 4 | — | 0080-elements-1.js |
| progType | 2465 | 7 | — | 0080-elements-1.js |
| progInt | 2473 | 5 | — | 0080-elements-1.js |
| progParts | 2478 | 11 | — | 0080-elements-1.js |
| progBand | 2490 | 10 | progEl | 0080-elements-1.js |
| progSave | 2500 | 1 | — | 0080-elements-1.js |
| rpnClean | 2516 | 10 | — | 0080-elements-1.js |
| rpnItem | 2527 | 8 | — | 0080-elements-1.js |
| rpnLine | 2536 | 1 | — | 0080-elements-1.js |
| rpnFill | 2538 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2545 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2552 | 1 | — | 0080-elements-1.js |
| rpnSave | 2554 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2555 | 1 | — | 0080-elements-1.js |
| rpnKey | 2559 | 7 | — | 0080-elements-1.js |
| rpnArg | 2569 | 14 | — | 0080-elements-1.js |
| rpnWork | 2586 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2596 | 1 | — | 0080-elements-1.js |
| rpnTake | 2597 | 15 | — | 0080-elements-1.js |
| rpnOp | 2612 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2637 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2648 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2659 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2665 | 7 | — | 0080-elements-1.js |
| rpnShown | 2676 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2689 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2718 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2721 | 6 | — | 0080-elements-1.js |
| progRefresh | 2728 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2733 | 37 | — | 0080-elements-1.js |
| offerUndo | 2779 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2784 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2802 | 8 | — | 0080-elements-1.js |
| nfOpts | 2814 | 1 | — | 0080-elements-1.js |
| tgt | 2818 | 1 | — | 0080-elements-1.js |
| boxed | 2818 | 1 | — | 0080-elements-1.js |
| targetChanged | 2819 | 1 | — | 0080-elements-1.js |
| boxSelected | 2821 | 1 | — | 0080-elements-1.js |
| insert | 2824 | 34 | — | 0080-elements-1.js |
| naturalKey | 2863 | 17 | — | 0080-elements-1.js |
| naturalMove | 2882 | 11 | — | 0080-elements-1.js |
| mlOn | 2901 | 1 | — | 0080-elements-1.js |
| mlSetup | 2912 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2943 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2945 | 1 | — | 0080-elements-1.js |
| mlFromField | 2949 | 22 | — | 0080-elements-1.js |
| mlPlain | 2971 | 5 | — | 0080-elements-1.js |
| mlChanged | 2978 | 9 | — | 0080-elements-1.js |
| mlText | 2987 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2988 | 2 | — | 0080-elements-1.js |
| mlWords | 2991 | 5 | — | 0080-elements-1.js |
| mlInsert | 2997 | 14 | — | 0080-elements-1.js |
| mlAction | 3012 | 8 | — | 0080-elements-1.js |
| action | 3020 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3110 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3229 | 14 | — | 0080-elements-1.js |
| autosize | 3243 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3265 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3272 | 15 | — | 0080-elements-1.js |
| revealX | 3287 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3310 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3345 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3346 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3380 | 1 | — | 0086-key-modes.js |
| kmParen | 3382 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3388 | 5 | — | 0086-key-modes.js |
| kmBuild | 3393 | 12 | — | 0086-key-modes.js |
| kmTitle | 3405 | 1 | — | 0086-key-modes.js |
| kmChoose | 3406 | 5 | — | 0086-key-modes.js |
| kmSet | 3411 | 4 | — | 0086-key-modes.js |
| kmSync | 3416 | 22 | — | 0086-key-modes.js |
| kmLeave | 3439 | 1 | — | 0086-key-modes.js |
| focusExpr | 3440 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3453 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3472 | 9 | — | 0090-elements-2.js |
| givenExpr | 3488 | 21 | — | 0090-elements-2.js |
| normalizeField | 3509 | 7 | — | 0090-elements-2.js |
| noteField | 3526 | 9 | — | 0090-elements-2.js |
| stepField | 3535 | 13 | — | 0090-elements-2.js |
| syncTyping | 3550 | 1 | — | 0090-elements-2.js |
| exprChanged | 3551 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3572 | 1 | — | 0090-elements-2.js |
| asRead | 3573 | 1 | — | 0090-elements-2.js |
| treeProblem | 3575 | 17 | — | 0090-elements-2.js |
| isOpen | 3593 | 1 | — | 0090-elements-2.js |
| updateMathView | 3597 | 32 | — | 0090-elements-2.js |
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
| commit | 5431 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5447 | 3 | — | 0100-giac-1.js |
| commitWork | 5450 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5731 | 1 | — | 0100-giac-1.js |
| keptStale | 5732 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5734 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5738 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5748 | 12 | — | 0100-giac-1.js |
| keepLine | 5760 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5801 | 20 | — | 0100-giac-1.js |
| releaseKept | 5823 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5855 | 1 | — | 0100-giac-1.js |
| keptCut | 5862 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5913 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5938 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5966 | 16 | — | 0100-giac-1.js |
| definitionMade | 5982 | 26 | — | 0100-giac-1.js |
| setInput | 6008 | 12 | — | 0100-giac-1.js |
| hasAns | 6026 | 1 | — | 0110-giac-2.js |
| ansResolved | 6027 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6048 | 7 | — | 0110-giac-2.js |
| announce | 6080 | 7 | — | 0110-giac-2.js |
| formBoxes | 6113 | 1 | — | 0110-giac-2.js |
| cfRow | 6115 | 1 | — | 0110-giac-2.js |
| cfCol | 6116 | 1 | — | 0110-giac-2.js |
| cfOp | 6117 | 1 | — | 0110-giac-2.js |
| cfBig | 6118 | 1 | — | 0110-giac-2.js |
| cfT | 6119 | 1 | — | 0110-giac-2.js |
| cfLbl | 6120 | 1 | — | 0110-giac-2.js |
| textWidth | 6220 | 1 | — | 0110-giac-2.js |
| cfTeX | 6222 | 1 | — | 0110-giac-2.js |
| renderTeX | 6223 | 4 | — | 0110-giac-2.js |
| scanBox | 6231 | 11 | — | 0110-giac-2.js |
| boxText | 6243 | 5 | — | 0110-giac-2.js |
| asUnknown | 6251 | 5 | — | 0110-giac-2.js |
| formUnknown | 6259 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6261 | 9 | — | 0110-giac-2.js |
| formVar | 6271 | 5 | — | 0110-giac-2.js |
| formValue | 6276 | 10 | — | 0110-giac-2.js |
| eqNames | 6287 | 4 | — | 0110-giac-2.js |
| countEq | 6291 | 1 | — | 0110-giac-2.js |
| formProblems | 6293 | 36 | — | 0110-giac-2.js |
| formMissing | 6330 | 9 | — | 0110-giac-2.js |
| openForm | 6340 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6463 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6525 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6549 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6599 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6603 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6638 | 7 | — | 0110-giac-2.js |
| showCellPos | 6645 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6650 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6679 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6689 | 1 | — | 0110-giac-2.js |
| buildEquations | 6690 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6724 | 2 | — | 0110-giac-2.js |
| removeEquation | 6726 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6737 | 6 | — | 0110-giac-2.js |
| eqSide | 6744 | 5 | — | 0110-giac-2.js |
| solveExpr | 6749 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6763 | 4 | — | 0110-giac-2.js |
| closeForm | 6767 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6779 | 4 | — | 0110-giac-2.js |
| focusBox | 6786 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6795 | 11 | — | 0110-giac-2.js |
| formEnter | 6809 | 17 | — | 0110-giac-2.js |
| formChanged | 6826 | 68 | — | 0110-giac-2.js |
| revealResult | 6898 | 14 | — | 0110-giac-2.js |
| formInsert | 6913 | 17 | — | 0110-giac-2.js |
| formCalculate | 6930 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6963 | 8 | — | 0110-giac-2.js |
| formRestore | 6971 | 8 | — | 0110-giac-2.js |
| formRemember | 6980 | 19 | — | 0110-giac-2.js |
| keepDraft | 7002 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7007 | 5 | — | 0110-giac-2.js |
| formStep | 7013 | 14 | — | 0110-giac-2.js |
| formClear | 7027 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7038 | 23 | — | 0110-giac-2.js |
| matrixCells | 7062 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7072 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7085 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7102 | 11 | — | 0110-giac-2.js |
| pasteValue | 7115 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7123 | 10 | — | 0110-giac-2.js |
| pastedValues | 7134 | 12 | — | 0110-giac-2.js |
| pasteText | 7148 | 6 | — | 0110-giac-2.js |
| clipApi | 7157 | 1 | — | 0110-giac-2.js |
| clipShow | 7160 | 4 | — | 0110-giac-2.js |
| clipLook | 7164 | 8 | — | 0110-giac-2.js |
| clipPaste | 7172 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7185 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7252 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7261 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7290 | 27 | — | 0110-giac-2.js |
| parseBlock | 7317 | 17 | — | 0110-giac-2.js |
| formPaste | 7334 | 42 | — | 0110-giac-2.js |
| splitTop | 7378 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7389 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7432 | 9 | — | 0110-giac-2.js |
| hasX | 7447 | 1 | — | 0110-giac-2.js |
| r6 | 7448 | 1 | — | 0110-giac-2.js |
| eqVars | 7449 | 4 | — | 0110-giac-2.js |
| formGraphable | 7453 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7473 | 12 | — | 0110-giac-2.js |
| around | 7485 | 1 | — | 0110-giac-2.js |
| pairText | 7486 | 1 | — | 0110-giac-2.js |
| formGraph | 7487 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7571 | 11 | — | 0120-giac-3.js |
| plotSystem | 7583 | 15 | — | 0120-giac-3.js |
| matrixRows | 7609 | 15 | — | 0120-giac-3.js |
| graphRoute | 7624 | 39 | — | 0120-giac-3.js |
| graphOf | 7663 | 23 | — | 0120-giac-3.js |
| graphLabel | 7687 | 2 | — | 0120-giac-3.js |
| plottable | 7694 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7703 | 1 | — | 0120-giac-3.js |
| beforeClose | 7705 | 4 | — | 0120-giac-3.js |
| selectBox | 7711 | 17 | — | 0120-giac-3.js |
| firstPart | 7730 | 1 | — | 0120-giac-3.js |
| referenceParts | 7744 | 1 | — | 0120-giac-3.js |
| referenceText | 7745 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7746 | 1 | — | 0120-giac-3.js |
| lineRefs | 7748 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7749 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7776 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7797 | 22 | — | 0120-giac-3.js |
| putAns | 7823 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7834 | 1 | — | 0120-giac-3.js |
| isOwnName | 7845 | 1 | — | 0120-giac-3.js |
| ansApart | 7846 | 1 | — | 0120-giac-3.js |
| ansFixed | 7847 | 12 | — | 0120-giac-3.js |
| ansNot | 7859 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7873 | 1 | — | 0120-giac-3.js |
| hasConstant | 7906 | 4 | — | 0120-giac-3.js |
| rowValue | 7911 | 9 | — | 0120-giac-3.js |
| insertText | 7923 | 1 | — | 0120-giac-3.js |
| wrapValue | 7924 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7927 | 7 | — | 0120-giac-3.js |
| roundHowText | 7935 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7941 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7947 | 1 | — | 0120-giac-3.js |
| sureZeros | 7952 | 5 | — | 0120-giac-3.js |
| farFrom | 7958 | 8 | — | 0120-giac-3.js |
| halfUlp | 7967 | 1 | — | 0120-giac-3.js |
| keptValue | 7975 | 8 | — | 0120-giac-3.js |
| applyUnc | 7985 | 1 | — | 0120-giac-3.js |
| settlePM | 7990 | 1 | — | 0120-giac-3.js |
| settleUnc | 7995 | 23 | — | 0120-giac-3.js |
| pmRight | 8035 | 1 | — | 0120-giac-3.js |
| lossKind | 8036 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8051 | 1 | — | 0120-giac-3.js |
| lossFound | 8055 | 18 | — | 0120-giac-3.js |
| settleLoss | 8075 | 35 | — | 0120-giac-3.js |
| lossPreview | 8112 | 6 | — | 0120-giac-3.js |
| decParts | 8120 | 1 | — | 0120-giac-3.js |
| sigDigits | 8122 | 1 | — | 0120-giac-3.js |
| roundSig | 8124 | 1 | — | 0120-giac-3.js |
| decAgree | 8126 | 1 | — | 0120-giac-3.js |
| curPrecision | 8128 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8132 | 1 | — | 0120-giac-3.js |
| ansBack | 8148 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8166 | 1 | — | 0120-giac-3.js |
| bigGet | 8172 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8175 | 1 | — | 0120-giac-3.js |
| bigTried | 8176 | 1 | — | 0120-giac-3.js |
| hpGet | 8177 | 1 | — | 0120-giac-3.js |
| selUnc | 8181 | 5 | — | 0120-giac-3.js |
| lineUsable | 8187 | 1 | — | 0120-giac-3.js |
| refApprox | 8189 | 7 | — | 0120-giac-3.js |
| refineRefs | 8200 | 36 | — | 0120-giac-3.js |
| askExact | 8242 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8250 | 10 | — | 0120-giac-3.js |
| knowSure | 8262 | 26 | — | 0120-giac-3.js |
| sureRefs | 8289 | 6 | — | 0120-giac-3.js |
| lineAgain | 8300 | 1 | — | 0120-giac-3.js |
| ungrouped | 8301 | 1 | — | 0120-giac-3.js |
| bigExact | 8302 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8343 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8355 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8361 | 4 | — | 0120-giac-3.js |
| insertResult | 8366 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8404 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8413 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8415 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8421 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8422 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8430 | 1 | — | 0120-giac-3.js |
| renderHistory | 8438 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8477 | 4 | — | 0120-giac-3.js |
| drawOlder | 8481 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8496 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8500 | 12 | — | 0120-giac-3.js |
| historyItem | 8513 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8576 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8602 | 16 | — | 0120-giac-3.js |
| oneItems | 8625 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8626 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8627 | 11 | — | 0120-giac-3.js |
| oneLines | 8638 | 14 | — | 0120-giac-3.js |
| edgeFade | 8654 | 6 | — | 0120-giac-3.js |
| fadeSel | 8664 | 1 | — | 0120-giac-3.js |
| fadesIn | 8665 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8678 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8690 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8721 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8773 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8774 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8782 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8817 | 1 | — | 0120-giac-3.js |
| historyMenu | 8818 | 93 | — | 0120-giac-3.js |
| functionOfX | 8914 | 8 | — | 0120-giac-3.js |
| outerParens | 8923 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8942 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9001 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9011 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9021 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9034 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9038 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9050 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9052 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9065 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9068 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9088 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9094 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9095 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9102 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9132 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9133 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9137 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9155 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9273 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9320 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9511 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9573 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9608 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9629 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10743 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10757 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10760 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10766 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10767 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10784 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10788 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10789 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10801 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10811 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10873 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10913 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11045 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11087 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11094 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11095 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11107 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11108 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11109 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11110 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11116 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11142 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11153 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11167 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11233 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11275 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11284 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11293 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11302 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11312 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11328 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11337 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11353 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11358 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11370 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11371 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11373 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11376 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11382 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11395 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11396 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11398 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11405 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11423 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11434 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11439 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11453 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11469 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11476 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11484 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11485 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11534 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11536 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11580 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11598 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11606 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11627 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11628 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11641 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11657 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11691 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11705 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11712 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11713 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11725 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11730 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11890 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11900 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11918 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11927 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11948 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11954 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11975 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11981 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11991 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12006 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12038 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12043 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12082 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12112 | 4 | — | 0150-a-line-of-the.js |
| layers | 12116 | 17 | — | 0150-a-line-of-the.js |
| panel | 12135 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12180 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12255 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12263 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12280 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12337 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12342 | 14 | — | 0160-examples.js |
| runStarter | 12356 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12366 | 1 | — | 0160-examples.js |
| useExample | 12508 | 5 | — | 0160-examples.js |
| openExamples | 12513 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12547 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12587 | 7 | — | 0170-catalogs.js |
| catName | 12631 | 1 | — | 0170-catalogs.js |
| openCatalog | 12784 | 68 | — | 0170-catalogs.js |
| localName | 12857 | 8 | — | 0170-catalogs.js |
| catalogRow | 12865 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12905 | 6 | — | 0170-catalogs.js |
| argSep | 12913 | 1 | — | 0170-catalogs.js |
| syntaxText | 12914 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12925 | 4 | — | 0170-catalogs.js |
| useItem | 12929 | 5 | — | 0170-catalogs.js |
| unitText | 12971 | 5 | — | 0170-catalogs.js |
| loadSugData | 12976 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12983 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13011 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13027 | 15 | — | 0170-catalogs.js |
| unitsIn | 13044 | 14 | — | 0170-catalogs.js |
| unitNote | 13058 | 1 | — | 0170-catalogs.js |
| conversionChips | 13096 | 13 | — | 0170-catalogs.js |
| nameChips | 13111 | 40 | — | 0170-catalogs.js |
| unitCategory | 13152 | 4 | — | 0170-catalogs.js |
| showSuggest | 13156 | 11 | — | 0170-catalogs.js |
| applySuggest | 13168 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 13189 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13231 | 62 | — | 0170-catalogs.js |
| argContext | 13299 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13317 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13354 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13382 | 1 | — | 0180-plot.js |
| topParts | 13384 | 12 | — | 0180-plot.js |
| topEquals | 13397 | 9 | — | 0180-plot.js |
| polarText | 13407 | 1 | — | 0180-plot.js |
| lineItems | 13409 | 28 | — | 0180-plot.js |
| equal2dKey | 13441 | 1 | — | 0180-plot.js |
| equal2dFor | 13442 | 9 | — | 0180-plot.js |
| plotItems | 13451 | 7 | — | 0180-plot.js |
| itemDefines | 13461 | 1 | — | 0180-plot.js |
| boxKind | 13476 | 1 | — | 0180-plot.js |
| tRange | 13478 | 1 | — | 0180-plot.js |
| sampleCurve | 13480 | 28 | — | 0180-plot.js |
| marchCells | 13510 | 48 | — | 0180-plot.js |
| gridAxis | 13558 | 1 | — | 0180-plot.js |
| computeImplicit | 13560 | 50 | — | 0180-plot.js |
| implicitWindow | 13611 | 8 | — | 0180-plot.js |
| shownExpr | 13622 | 1 | — | 0180-plot.js |
| setItems | 13623 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13663 | 1 | — | 0190-sliders.js |
| fkLetters | 13666 | 4 | — | 0190-sliders.js |
| sliderLetters | 13670 | 10 | — | 0190-sliders.js |
| withSliders | 13681 | 4 | — | 0190-sliders.js |
| sliderOf | 13688 | 9 | — | 0190-sliders.js |
| sliderSet | 13697 | 5 | — | 0190-sliders.js |
| sliderValues | 13702 | 5 | — | 0190-sliders.js |
| sliderShown | 13707 | 1 | — | 0190-sliders.js |
| sliderBox | 13710 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13838 | 22 | — | 0190-sliders.js |
| sliderGif | 13862 | 39 | — | 0190-sliders.js |
| frameWithBand | 13902 | 12 | — | 0190-sliders.js |
| closedCurve | 13916 | 6 | — | 0190-sliders.js |
| selfCrossings | 13928 | 35 | — | 0190-sliders.js |
| crossesItself | 13963 | 38 | — | 0190-sliders.js |
| polarCover | 14010 | 40 | — | 0190-sliders.js |
| overlapShare | 14050 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14090 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14121 | 1 | — | 0190-sliders.js |
| curveValue | 14122 | 18 | — | 0190-sliders.js |
| curveToolsChanged | 14140 | 23 | — | 0190-sliders.js |
| computeCurves | 14163 | 12 | — | 0190-sliders.js |
| curvesBox | 14176 | 8 | — | 0190-sliders.js |
| drawCurves | 14184 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14204 | 10 | — | 0190-sliders.js |
| openPlot | 14214 | 212 | — | 0190-sliders.js |
| openPlotWith | 14434 | 30 | — | 0190-sliders.js |
| askEngine | 14469 | 4 | — | 0190-sliders.js |
| askNumber | 14478 | 4 | — | 0190-sliders.js |
| askText | 14484 | 1 | — | 0190-sliders.js |
| withoutC | 14488 | 8 | — | 0190-sliders.js |
| applyPending | 14497 | 45 | — | 0190-sliders.js |
| compute | 14542 | 98 | — | 0190-sliders.js |
| autoView | 14640 | 50 | — | 0190-sliders.js |
| ctlRoom | 14691 | 4 | — | 0190-sliders.js |
| withoutRoom | 14696 | 5 | — | 0190-sliders.js |
| gifRoom | 14702 | 5 | — | 0190-sliders.js |
| niceStep | 14707 | 6 | — | 0190-sliders.js |
| fmt | 14714 | 7 | — | 0190-sliders.js |
| gridValues | 14723 | 8 | — | 0190-sliders.js |
| viewOk | 14732 | 4 | — | 0190-sliders.js |
| draw | 14736 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14847 | 27 | — | 0190-sliders.js |
| shortValue | 14876 | 10 | — | 0190-sliders.js |
| zoom | 14886 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14917 | 134 | — | 0190-sliders.js |
| showPoint | 15051 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15077 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15125 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15126 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15131 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15147 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15151 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15152 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15167 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15196 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15206 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15227 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15284 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15290 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15301 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15312 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15322 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15348 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15364 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15385 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15399 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15418 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15436 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15438 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15451 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15480 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15485 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15508 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15528 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15551 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15557 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15564 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15583 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15614 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15626 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15639 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15641 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15646 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15652 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15653 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15655 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15656 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15663 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15674 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15702 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15770 | 62 | — | 0230-area.js |
| syncAreaBox | 15833 | 8 | — | 0230-area.js |
| setAreaOpen | 15843 | 11 | — | 0230-area.js |
| revToggled | 15856 | 11 | — | 0230-area.js |
| revFailed | 15875 | 6 | — | 0230-area.js |
| revLit | 15881 | 1 | — | 0230-area.js |
| revTo3d | 15882 | 25 | — | 0230-area.js |
| revHint | 15909 | 13 | — | 0230-area.js |
| revReady | 15924 | 7 | — | 0230-area.js |
| buildShapes | 15935 | 27 | — | 0230-area.js |
| buildShapes2d | 15962 | 1 | — | 0230-area.js |
| drawShape2d | 15965 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15977 | 23 | — | 0230-area.js |
| areaG | 16000 | 1 | — | 0230-area.js |
| areaTyped | 16004 | 1 | — | 0230-area.js |
| areaPairChanged | 16005 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16077 | 16 | — | 0230-area.js |
| findCrossings | 16097 | 35 | — | 0230-area.js |
| crossingsOver | 16135 | 12 | — | 0230-area.js |
| niceNumber | 16149 | 14 | — | 0230-area.js |
| short | 16163 | 1 | — | 0230-area.js |
| splitRoots | 16165 | 8 | — | 0230-area.js |
| computeArea | 16176 | 11 | — | 0230-area.js |
| areaNotDrawn | 16188 | 10 | — | 0230-area.js |
| areaKey | 16199 | 4 | — | 0230-area.js |
| showAreaMode | 16203 | 7 | — | 0230-area.js |
| setAreaMode | 16210 | 11 | — | 0230-area.js |
| revealArea | 16222 | 9 | — | 0230-area.js |
| computeAreaOnly | 16232 | 75 | — | 0230-area.js |
| seriesY | 16309 | 11 | — | 0230-area.js |
| drawArea | 16320 | 88 | — | 0230-area.js |
| fmtK | 16409 | 5 | — | 0230-area.js |
| revState | 16415 | 4 | — | 0230-area.js |
| revUndoable | 16419 | 12 | — | 0230-area.js |
| revRestore | 16431 | 7 | — | 0230-area.js |
| revOpen | 16439 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16458 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16459 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16461 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16466 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16478 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16481 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16496 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16530 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16537 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16545 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16566 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16576 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16580 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16635 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16637 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16775 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16802 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16885 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17031 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17063 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17076 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17092 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17093 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17095 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17107 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17120 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17127 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17131 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17142 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17348 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17365 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17530 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17548 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17551 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17575 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17595 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17602 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17627 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17640 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17706 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17819 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17854 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17867 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17897 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17919 | 1 | — | 0260-volume.js |
| shapeTo3d | 17921 | 7 | — | 0260-volume.js |
| buildVolume3d | 17928 | 143 | — | 0260-volume.js |
| volumeAuto | 18073 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18085 | 6 | — | 0260-volume.js |
| drawSphere | 18093 | 26 | — | 0260-volume.js |
| clearVolume | 18120 | 8 | — | 0260-volume.js |
| setVolumeShade | 18130 | 15 | — | 0260-volume.js |
| solidNow | 18153 | 7 | — | 0260-volume.js |
| showSolidValues | 18160 | 17 | — | 0260-volume.js |
| solidRefresh | 18178 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18183 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18190 | 30 | — | 0260-volume.js |
| volumeSetup | 18221 | 10 | — | 0260-volume.js |
| realRegion | 18241 | 10 | — | 0260-volume.js |
| findRealRegion | 18251 | 58 | — | 0260-volume.js |
| signChanges | 18310 | 9 | — | 0260-volume.js |
| polar | 18319 | 1 | — | 0260-volume.js |
| regionExpr | 18322 | 6 | — | 0260-volume.js |
| regionNumeric | 18330 | 10 | — | 0260-volume.js |
| regionDigits | 18341 | 1 | — | 0260-volume.js |
| regionExact | 18347 | 1 | — | 0260-volume.js |
| regionIntegral | 18350 | 9 | — | 0260-volume.js |
| aboutValue | 18360 | 1 | — | 0260-volume.js |
| computeVolume | 18363 | 32 | — | 0260-volume.js |
| encOffer | 18398 | 9 | — | 0260-volume.js |
| computeSurface | 18409 | 64 | — | 0260-volume.js |
| encD | 18496 | 1 | — | 0260-volume.js |
| encGrid | 18498 | 5 | — | 0260-volume.js |
| encParts | 18504 | 22 | — | 0260-volume.js |
| encEdge | 18528 | 14 | — | 0260-volume.js |
| nearSimples | 18543 | 12 | — | 0260-volume.js |
| nearSimple | 18555 | 1 | — | 0260-volume.js |
| shiftSq | 18557 | 1 | — | 0260-volume.js |
| encValues | 18559 | 1 | — | 0260-volume.js |
| encRound | 18561 | 39 | — | 0260-volume.js |
| encRect | 18602 | 33 | — | 0260-volume.js |
| encSum | 18637 | 28 | — | 0260-volume.js |
| encNumeric | 18667 | 6 | — | 0260-volume.js |
| encText | 18674 | 12 | — | 0260-volume.js |
| encExpr | 18688 | 13 | — | 0260-volume.js |
| encIntegral | 18703 | 20 | — | 0260-volume.js |
| encRegion | 18726 | 34 | — | 0260-volume.js |
| computeEnclosed | 18761 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18851 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18852 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18865 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18877 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18898 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18900 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19000 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19073 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19090 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19090 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19092 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19099 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19114 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19122 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19128 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19162 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19172 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19184 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19268 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19274 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19283 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19362 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19364 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19373 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19398 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19429 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19495 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19515 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19528 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19539 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19540 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19546 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19604 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19605 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19605 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19606 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19607 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19608 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19609 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19646 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19660 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19661 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19667 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19691 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19700 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19735 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19742 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19745 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19752 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19770 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19776 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19802 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19809 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19814 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19815 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20003 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20016 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20066 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20074 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20090 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20124 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20142 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20143 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20150 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20156 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20168 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20173 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20188 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20207 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20228 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20278 | 10 | — | 0290-3d-plot-1.js |
| labText | 20289 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20292 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20293 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20304 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20319 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20324 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20343 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20358 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20387 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20389 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20391 | 1 | — | 0290-3d-plot-1.js |
| digits | 20393 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20403 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20407 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20414 | 29 | — | 0290-3d-plot-1.js |
| digText | 20444 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20453 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20455 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20457 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20461 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20473 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20553 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20562 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20578 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20585 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20758 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20785 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20814 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20835 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20847 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20860 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20873 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20931 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20934 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20963 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21041 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21072 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21113 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21158 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21165 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21171 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21180 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21185 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21191 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21192 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21193 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21197 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21198 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21199 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21207 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21259 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21283 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21340 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21370 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21403 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21427 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21434 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21493 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21500 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21711 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21730 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21773 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21776 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21777 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21779 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21783 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21789 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21904 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21953 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21973 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22108 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22121 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22178 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22299 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22464 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22507 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22708 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22729 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22731 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22742 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22761 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22792 | 1 | — | 0310-3d-plot-3.js |
| pp | 22794 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22797 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22804 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22814 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22821 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22859 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22899 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22907 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22914 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22944 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22946 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22953 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22970 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22984 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23059 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23174 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23244 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23273 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23326 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23351 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23410 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23422 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23674 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23678 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24465 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24478 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24499 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24530 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24750 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24751 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24753 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24762 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24763 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24765 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24768 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24769 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24775 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24786 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24787 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24800 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24833 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24847 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24867 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24890 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24914 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24935 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24950 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24970 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24996 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25007 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25031 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25044 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25070 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25607 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25613 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25615 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25634 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25692 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25696 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25702 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25710 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25722 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25928 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25931 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25934 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25935 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25936 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25962 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25969 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25981 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25990 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26010 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26033 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26039 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26043 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26062 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26100 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26144 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26178 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26180 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26181 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26187 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26189 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26201 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26214 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26226 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26237 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26256 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26269 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26291 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26298 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26310 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26315 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26360 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26388 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26403 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26440 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26508 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26728 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26753 | 14 | — | 0380-user-definitions.js |
| noteNames | 26768 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26787 | 8 | — | 0380-user-definitions.js |
| noArgument | 26796 | 1 | — | 0380-user-definitions.js |
| savedForm | 26798 | 5 | — | 0380-user-definitions.js |
| defineAgain | 26803 | 30 | — | 0380-user-definitions.js |
| renameDef | 26837 | 9 | — | 0380-user-definitions.js |
| keepSaved | 26848 | 5 | — | 0380-user-definitions.js |
| defsNow | 26854 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26860 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26876 | 1 | — | 0380-user-definitions.js |
| openDefs | 26877 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27032 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27040 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27059 | 9 | — | 0390-exchange-rates.js |
| openRates | 27068 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27103 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27113 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27114 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27123 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27134 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27144 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27188 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27209 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27221 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27234 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27247 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27248 | 28 | — | 0400-history-search-selection.js |
| selKey | 27281 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27282 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27306 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27331 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27339 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27368 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27376 | 12 | — | 0400-history-search-selection.js |
| selMore | 27388 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27461 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27466 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27478 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27479 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27495 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27504 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27530 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27556 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27570 | 7 | — | 0410-memory-keys.js |
| showMemory | 27577 | 10 | — | 0410-memory-keys.js |
| memOp | 27593 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27611 | 3 | — | 0410-memory-keys.js |
| memAdd | 27616 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27685 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27699 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27704 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27721 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27731 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27737 | 5 | — | 0420-what-is-new.js |
| closeNews | 27744 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27745 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27801 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27824 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27825 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27828 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27839 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27841 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27870 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27880 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27885 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27894 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27944 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27946 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27962 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27971 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27980 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27998 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28020 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28038 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28047 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28064 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28067 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28073 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28082 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28092 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28103 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28127 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28148 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28149 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28163 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28169 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28175 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28190 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28294 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28301 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28329 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28335 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28344 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28351 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28358 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28360 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28366 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28371 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28376 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28377 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28378 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28387 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28392 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28403 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28410 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28434 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28437 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28454 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28485 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28492 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28495 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28498 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28502 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28513 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28532 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28751 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28769 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28771 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28779 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28782 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28791 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28798 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28805 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28833 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28834 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28838 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28850 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28864 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28926 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28959 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29047 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29060 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 29093 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 29157 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29159 | 32 | — | 0440-everyday-calculations.js |
| investLine | 29197 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29204 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29206 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29207 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29209 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29209 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29211 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29213 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29216 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29220 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29220 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29222 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29223 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29224 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29226 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29228 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29241 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29245 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29246 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29250 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29309 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29319 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29329 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29427 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29501 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29550 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29624 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29664 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29670 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29728 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29735 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29737 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29757 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29758 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29759 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29761 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29764 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29765 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29811 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29826 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29830 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29836 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29842 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29888 | 1 | — | 0450-conversion.js |
| fuelFrom | 29889 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29892 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29911 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29913 | 5 | — | 0460-statistics-1.js |
| statNum | 29919 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29934 | 5 | — | 0460-statistics-1.js |
| statVal | 29943 | 4 | — | 0460-statistics-1.js |
| statPlain | 29955 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29966 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29978 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29990 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30003 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30010 | 4 | — | 0460-statistics-1.js |
| statMedian | 30020 | 1 | — | 0460-statistics-1.js |
| statSum | 30024 | 5 | — | 0460-statistics-1.js |
| statOne | 30030 | 17 | — | 0460-statistics-1.js |
| allSame | 30050 | 1 | — | 0460-statistics-1.js |
| statLine | 30053 | 17 | — | 0460-statistics-1.js |
| statR2 | 30072 | 10 | — | 0460-statistics-1.js |
| statModels | 30083 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30200 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30213 | 21 | — | 0460-statistics-1.js |
| slipKey | 30262 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30264 | 155 | — | 0460-statistics-1.js |
| importDecode | 30434 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30451 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30472 | 7 | — | 0460-statistics-1.js |
| importParse | 30480 | 33 | — | 0460-statistics-1.js |
| importFailText | 30513 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30524 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30539 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30614 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30638 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30644 | 2 | — | 0460-statistics-1.js |
| noteWord | 30648 | 1 | — | 0460-statistics-1.js |
| noteUses | 30650 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30664 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31338 | 9 | — | 0460-statistics-1.js |
| DISTS | 31348 | 7 | — | 0460-statistics-1.js |
| distCheck | 31357 | 7 | — | 0460-statistics-1.js |
| distPdf | 31365 | 14 | — | 0460-statistics-1.js |
| distMoments | 31400 | 7 | — | 0470-statistics-2.js |
| distRange | 31407 | 8 | — | 0470-statistics-2.js |
| distExpr | 31421 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31438 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31481 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31509 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31525 | 8 | — | 0470-statistics-2.js |
| tickNum | 31533 | 1 | — | 0470-statistics-2.js |
| binStep | 31537 | 10 | — | 0470-statistics-2.js |
| statPoly | 31548 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31569 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31571 | 1 | — | 0470-statistics-2.js |
| statsNow | 31577 | 1 | — | 0470-statistics-2.js |
| statsWith | 31584 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31596 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31619 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31633 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32375 | 5 | — | 0470-statistics-2.js |
| convertPane | 32382 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32389 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32813 | 1 | — | 0480-tools-1.js |
| toolMatches | 32814 | 6 | — | 0480-tools-1.js |
| toolTexts | 32825 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32838 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32847 | 4 | — | 0480-tools-1.js |
| toolMoment | 32856 | 1 | — | 0480-tools-1.js |
| toolCopy | 32857 | 1 | — | 0480-tools-1.js |
| toolKeep | 32858 | 1 | — | 0480-tools-1.js |
| toolMemo | 32860 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32861 | 1 | — | 0480-tools-1.js |
| itApi | 32862 | 8 | — | 0480-tools-1.js |
| loadCAD | 32871 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32877 | 4 | — | 0480-tools-1.js |
| cadApi | 32881 | 12 | — | 0480-tools-1.js |
| openCAD | 32893 | 4 | — | 0480-tools-1.js |
| pickCad | 32899 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32924 | 8 | — | 0480-tools-1.js |
| cadArrived | 32932 | 26 | — | 0480-tools-1.js |
| loadAR | 32959 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32962 | 4 | — | 0480-tools-1.js |
| arApi | 32968 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32975 | 3 | — | 0480-tools-1.js |
| loadTech | 32981 | 4 | — | 0480-tools-1.js |
| jsonOf | 32985 | 1 | — | 0480-tools-1.js |
| techApi | 32986 | 23 | — | 0480-tools-1.js |
| openTech | 33009 | 3 | — | 0480-tools-1.js |
| openToolLine | 33013 | 1 | — | 0480-tools-1.js |
| itKindOf | 33018 | 15 | — | 0480-tools-1.js |
| itWork | 33033 | 4 | — | 0480-tools-1.js |
| itPreview | 33038 | 8 | — | 0480-tools-1.js |
| itCommit | 33047 | 11 | — | 0480-tools-1.js |
| updateItBand | 33061 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33077 | 3 | — | 0480-tools-1.js |
| useTool | 33080 | 11 | — | 0480-tools-1.js |
| toolRow | 33091 | 5 | — | 0480-tools-1.js |
| openTools | 33096 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33162 | 2 | — | 0480-tools-1.js |
| PV | 33165 | 23 | — | 0480-tools-1.js |
| PHYS | 33190 | 144 | — | 0480-tools-1.js |
| sigDigits | 33335 | 8 | — | 0480-tools-1.js |
| sigRound | 33345 | 13 | — | 0480-tools-1.js |
| unitShow | 33359 | 1 | — | 0480-tools-1.js |
| supNum | 33360 | 1 | — | 0480-tools-1.js |
| unitDim | 33363 | 8 | — | 0480-tools-1.js |
| closedExpr | 33374 | 1 | — | 0480-tools-1.js |
| physValue | 33375 | 16 | — | 0480-tools-1.js |
| physParse | 33392 | 6 | — | 0480-tools-1.js |
| physSolve | 33399 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33441 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33636 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33637 | 1 | — | 0480-tools-1.js |
| prRng | 33640 | 5 | — | 0480-tools-1.js |
| prGcd | 33645 | 1 | — | 0480-tools-1.js |
| prQ | 33646 | 1 | — | 0480-tools-1.js |
| prQtext | 33647 | 1 | — | 0480-tools-1.js |
| prPoly | 33650 | 9 | — | 0480-tools-1.js |
| prMake | 33660 | 75 | — | 0480-tools-1.js |
| prSteps | 33736 | 1 | — | 0480-tools-1.js |
| prAsk | 33737 | 6 | — | 0480-tools-1.js |
| prAnswer | 33744 | 8 | — | 0480-tools-1.js |
| prParts | 33753 | 7 | — | 0480-tools-1.js |
| prJudge | 33761 | 23 | — | 0480-tools-1.js |
| prHint | 33785 | 11 | — | 0480-tools-1.js |
| prRedo | 33796 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33797 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33798 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33802 | 2 | — | 0480-tools-1.js |
| prIsIT | 33804 | 1 | — | 0480-tools-1.js |
| prSub | 33805 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33806 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33807 | 76 | — | 0480-tools-1.js |
| prAskIT | 33883 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33909 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33921 | 18 | — | 0480-tools-1.js |
| prHintIT | 33940 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33968 | 32 | — | 0480-tools-1.js |
| itGoName | 34116 | 6 | — | 0490-tools-2.js |
| itGo | 34122 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34127 | 23 | — | 0490-tools-2.js |
| openITIndex | 34150 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34164 | 13 | — | 0490-tools-2.js |
| prPrint | 34177 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34187 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34297 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34381 | 1 | — | 0490-tools-2.js |
| cardOf | 34390 | 1 | — | 0490-tools-2.js |
| levelName | 34391 | 1 | — | 0490-tools-2.js |
| openLearn | 34392 | 30 | — | 0490-tools-2.js |
| cardGraph | 34423 | 37 | — | 0490-tools-2.js |
| cardExample | 34464 | 18 | — | 0490-tools-2.js |
| cardSection | 34482 | 1 | — | 0490-tools-2.js |
| symLearned | 34499 | 1 | — | 0490-tools-2.js |
| symDictInto | 34500 | 25 | — | 0490-tools-2.js |
| symExample | 34529 | 7 | — | 0490-tools-2.js |
| symSlider | 34537 | 28 | — | 0490-tools-2.js |
| openSymCard | 34566 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34593 | 33 | — | 0490-tools-2.js |
| openCard | 34627 | 34 | — | 0490-tools-2.js |
| autoArgs | 34662 | 1 | — | 0490-tools-2.js |
| openAutoCard | 34663 | 27 | — | 0490-tools-2.js |
| keyWhere | 34694 | 8 | — | 0490-tools-2.js |
| howShown | 34702 | 1 | — | 0490-tools-2.js |
| howGo | 34703 | 1 | — | 0490-tools-2.js |
| howRow | 34704 | 9 | — | 0490-tools-2.js |
| cardForLine | 34714 | 24 | — | 0490-tools-2.js |
| cardKeys | 34739 | 1 | — | 0490-tools-2.js |
| cardHow | 34744 | 7 | — | 0490-tools-2.js |
| lsE | 34752 | 1 | — | 0490-tools-2.js |
| lsS | 34753 | 1 | — | 0490-tools-2.js |
| ownText | 34755 | 1 | — | 0490-tools-2.js |
| lessonFill | 34766 | 10 | — | 0490-tools-2.js |
| prHow | 34778 | 1 | — | 0490-tools-2.js |
| unitSheet | 34781 | 10 | — | 0490-tools-2.js |
| newestLine | 34794 | 1 | — | 0490-tools-2.js |
| openToolId | 34795 | 1 | — | 0490-tools-2.js |
| open3dTry | 34796 | 7 | — | 0490-tools-2.js |
| needLine | 34803 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34804 | 36 | — | 0490-tools-2.js |
| openAppCard | 34840 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34859 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34864 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34872 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34884 | 8 | — | 0500-lists.js |
| openLists | 34892 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34916 | 2 | — | 0510-result-actions.js |
| copyActs | 34918 | 1 | — | 0510-result-actions.js |
| valueSheet | 34919 | 6 | — | 0510-result-actions.js |
| resultSheet | 34933 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34946 | 7 | — | 0510-result-actions.js |
| keepResult | 34960 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35134 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35342 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35384 | 1 | — | 0520-settings.js |
| updateChips | 35385 | 12 | — | 0520-settings.js |
| fitBar | 35405 | 6 | — | 0520-settings.js |
| fitEntry | 35430 | 24 | — | 0520-settings.js |
| fieldInSight | 35456 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35466 | 10 | — | 0520-settings.js |
| precisionOther | 35477 | 6 | — | 0520-settings.js |
| cycle | 35483 | 7 | — | 0520-settings.js |
| quickNow | 35494 | 1 | — | 0520-settings.js |
| quickSheet | 35495 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35517 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35539 | 5 | — | 0530-about.js |
| shareApp | 35545 | 6 | — | 0530-about.js |
| sendFeedback | 35553 | 9 | — | 0530-about.js |
| openAbout | 35562 | 51 | — | 0530-about.js |
| loadLicenses | 35614 | 10 | — | 0530-about.js |
| openLicenses | 35624 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35653 | 1 | — | 0540-pro.js |
| proPrompt | 35659 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35696 | 5 | — | 0540-pro.js |
| openTerms | 35704 | 1 | — | 0540-pro.js |
| cautionLine | 35710 | 4 | — | 0540-pro.js |
| joinSentences | 35715 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35720 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35732 | 1 | — | 0540-pro.js |
| PRO_LINE | 35734 | 24 | — | 0540-pro.js |
| PRO_INFO | 35759 | 32 | — | 0540-pro.js |
| proFeatures | 35795 | 7 | — | 0540-pro.js |
| proIco | 35825 | 6 | — | 0540-pro.js |
| freeFeatures | 35832 | 6 | — | 0540-pro.js |
| openPro | 35838 | 7 | — | 0540-pro.js |
| proStrip | 35849 | 18 | — | 0540-pro.js |
| fillPro | 35867 | 78 | — | 0540-pro.js |
| buyPro | 35945 | 4 | — | 0540-pro.js |
| restorePro | 35949 | 5 | — | 0540-pro.js |
| proChanged | 35955 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35971 | 30 | — | 0550-export.js |
| plainNumber | 36006 | 4 | — | 0550-export.js |
| clearHistImport | 36018 | 4 | histImport | 0550-export.js |
| importHistory | 36022 | 6 | histImport | 0550-export.js |
| csvContext | 36043 | 6 | — | 0550-export.js |
| readContext | 36049 | 13 | — | 0550-export.js |
| mapSnapshot | 36062 | 1 | — | 0550-export.js |
| fitFormOk | 36067 | 1 | — | 0550-export.js |
| histArith | 36068 | 1 | — | 0550-export.js |
| histValueOk | 36069 | 1 | — | 0550-export.js |
| saysExact | 36072 | 1 | — | 0550-export.js |
| keptValueOk | 36073 | 1 | — | 0550-export.js |
| histDec | 36081 | 1 | — | 0550-export.js |
| histKindCell | 36089 | 1 | — | 0550-export.js |
| histValueCell | 36097 | 1 | — | 0550-export.js |
| histSolFits | 36100 | 9 | — | 0550-export.js |
| histValueFits | 36112 | 21 | — | 0550-export.js |
| histToolFromFile | 36137 | 15 | — | 0550-export.js |
| exprForm | 36156 | 1 | — | 0550-export.js |
| histKeyExpr | 36157 | 1 | — | 0550-export.js |
| histFromComma | 36159 | 7 | — | 0550-export.js |
| histFromFile | 36170 | 6 | — | 0550-export.js |
| histExprFromFile | 36179 | 4 | — | 0550-export.js |
| histMinute | 36185 | 1 | — | 0550-export.js |
| histFileSame | 36198 | 23 | — | 0550-export.js |
| histAnswerKey | 36224 | 6 | — | 0550-export.js |
| histSameLine | 36233 | 2 | — | 0550-export.js |
| renumberRead | 36239 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36254 | 6 | — | 0550-export.js |
| parseHistoryFile | 36261 | 94 | — | 0550-export.js |
| histCsvKey | 36380 | 1 | — | 0550-export.js |
| readHistoryFile | 36389 | 85 | histPinned | 0550-export.js |
| historyFileText | 36478 | 1 | — | 0550-export.js |
| exportHistory | 36481 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36512 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36517 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36525 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36535 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36541 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36550 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36568 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36598 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36621 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36628 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36665 | 7 | — | 0570-back-pause.js |
| resetKeys | 36676 | 5 | — | 0570-back-pause.js |
| resetSheet | 36681 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36706 | 12 | — | 0570-back-pause.js |
| undoReady | 36720 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36724 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36726 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36729 | 7 | — | 0570-back-pause.js |
| resetAll | 36736 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36766 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36775 | 23 | — | 0570-back-pause.js |
| defsOf | 36798 | 1 | — | 0570-back-pause.js |
| namesGone | 36800 | 10 | — | 0570-back-pause.js |
| putBackLater | 36813 | 7 | — | 0570-back-pause.js |
| lostSheet | 36822 | 10 | — | 0570-back-pause.js |
| resetUndo | 36832 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36893 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36902 | 4 | — | 0570-back-pause.js |
| plainObj | 36906 | 1 | — | 0570-back-pause.js |
| keptInner | 36908 | 1 | — | 0570-back-pause.js |
| nameOk | 36910 | 1 | — | 0570-back-pause.js |
| textOk | 36911 | 1 | — | 0570-back-pause.js |
| defVarOk | 36912 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36913 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36916 | 2 | — | 0570-back-pause.js |
| backupValue | 36919 | 57 | — | 0570-back-pause.js |
| backupCheck | 36979 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37028 | 4 | — | 0570-back-pause.js |
| utf8Size | 37053 | 10 | — | 0570-back-pause.js |
| megabytes | 37063 | 1 | — | 0570-back-pause.js |
| groupedInt | 37064 | 1 | — | 0570-back-pause.js |
| backupOver | 37066 | 35 | — | 0570-back-pause.js |
| backupData | 37102 | 24 | — | 0570-back-pause.js |
| backupExport | 37126 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37163 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37177 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37195 | 13 | — | 0570-back-pause.js |
| backupArrived | 37209 | 7 | — | 0570-back-pause.js |
| backupSheet | 37217 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37247 | 1 | — | 0570-back-pause.js |
| defineEach | 37249 | 13 | — | 0570-back-pause.js |
| backupApply | 37262 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37313 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37314 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37347 | 3 | — | 0580-boot.js |
| activeSkin | 37350 | 1 | — | 0580-boot.js |
| skinFace | 37352 | 6 | — | 0580-boot.js |
| openSettingAt | 37359 | 8 | — | 0580-boot.js |
| openThemes | 37368 | 5 | — | 0580-boot.js |
| closeSkinTip | 37378 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37379 | 21 | skinTip | 0580-boot.js |
| tellBars | 37403 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37413 | 7 | — | 0580-boot.js |
| addKeyHint | 37421 | 4 | — | 0580-boot.js |
| syncKeyHints | 37425 | 6 | — | 0580-boot.js |
| fitKeyHints | 37433 | 13 | — | 0580-boot.js |
| applyTheme | 37447 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37478 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37502 | 19 | — | 0580-boot.js |
| chooseLanguage | 37524 | 5 | — | 0580-boot.js |
| langAutoLabel | 37530 | 5 | — | 0580-boot.js |
| langAutoNote | 37535 | 1 | — | 0580-boot.js |
| setLanguage | 37536 | 25 | — | 0580-boot.js |
| boot | 37585 | 29 | — | 0580-boot.js |
| startupMark | 37619 | 8 | — | 0580-boot.js |
| startEngine | 37627 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
