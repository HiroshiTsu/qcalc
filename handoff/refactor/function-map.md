# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,311、ページの関数の一番上の関数 1,807、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24754 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32914 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31932 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26174 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5755 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33827 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24498 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27628 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29735 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14823 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36685 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18206 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26843 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23583 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9727 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20889 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34977 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22576 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21661 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18429 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12245 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23375 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31525 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28057 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18993 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34672 | 146 | tools | 0480-tools-1.js |
| revShells | 17685 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17949 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5058 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15527 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12415 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1890 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2885 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1712 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11469 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1897 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2390 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28238 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8842 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2852 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28351 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31804 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1894 | 57 | 2 | keepLine, releaseKept |
| histSel | 1872 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1899 | 8 | 2 | liveCell, liveCellOff |
| page | 2181 | 8 | 2 | setPage, settingsChanged |
| sugData | 13565 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1874 | 5 | 2 | memAdd, memOp |
| backupTip | 38884 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1872 | 4 | 2 | closeNews, showNews |
| fromBand | 1900 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5677 | 4 | 2 | commit, commitWork |
| stopping | 5677 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38949 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1872 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1899 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1970 | 2 | 2 | autoFold, foldKeys |
| refitT | 866 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 952 | 1 | 2 | openSettings, saveSettings |
| livePending | 1898 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3605 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5677 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12904 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13565 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37578 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38192 | 1 | 2 | fileSaved, saveText |
| S | 917 | 81 | 1 | openSettings |
| NF | 984 | 46 | 1 | applyNumFmt |
| commaMode | 984 | 30 | 1 | applyNumFmt |
| engineReady | 3605 | 11 | 1 | startEngine |
| ansNos | 1730 | 10 | 1 | setAnsNos |
| PRO | 1270 | 6 | 1 | proChanged |
| dualKeys | 2390 | 6 | 1 | applyDualKeys |
| keysFolded | 2434 | 6 | 1 | foldKeys |
| rpnKeys | 2345 | 5 | 1 | buildKeypad |
| histTouching | 1913 | 4 | 1 | histTouchEnd |
| digitsSeen | 29151 | 4 | 1 | digitsMark |
| histReveal | 1903 | 3 | 1 | revealHistLine |
| pinch | 2030 | 3 | 1 | bindPinch |
| engineName | 37090 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1898 | 2 | 1 | showPreview |
| progEl | 2562 | 2 | 1 | progBand |
| rpnEl | 2762 | 2 | 1 | rpnPaint |
| previewTimer | 3605 | 2 | 1 | exprChanged |
| busyTimer | 5677 | 2 | 1 | commitWork |
| flashTimer | 6048 | 2 | 1 | flashRecorded |
| iRad | 15938 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 844 | 1 | — | 0040-settings.js |
| clampText | 845 | 1 | — | 0040-settings.js |
| textFactor | 846 | 1 | — | 0040-settings.js |
| textScale | 847 | 1 | — | 0040-settings.js |
| histScale | 848 | 1 | — | 0040-settings.js |
| wrapMode | 856 | 1 | — | 0040-settings.js |
| wrapChars | 857 | 1 | — | 0040-settings.js |
| applyWrap | 858 | 5 | — | 0040-settings.js |
| applyTextSize | 869 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 885 | 5 | refitT | 0040-settings.js |
| setTextFactor | 892 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 966 | 4 | — | 0050-number-format.js |
| localeFormat | 973 | 11 | — | 0050-number-format.js |
| groupLike | 991 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1006 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1045 | 14 | — | 0050-number-format.js |
| isDigit | 1059 | 1 | — | 0050-number-format.js |
| ungroupDots | 1065 | 5 | — | 0050-number-format.js |
| unApart | 1073 | 1 | — | 0050-number-format.js |
| toInternal | 1074 | 12 | — | 0050-number-format.js |
| basedPoint | 1087 | 1 | — | 0050-number-format.js |
| toDisplay | 1092 | 1 | — | 0050-number-format.js |
| answerDisplay | 1094 | 1 | — | 0050-number-format.js |
| withSigns | 1095 | 7 | — | 0050-number-format.js |
| displayed | 1102 | 8 | — | 0050-number-format.js |
| mathSource | 1127 | 13 | — | 0050-number-format.js |
| commaMath | 1141 | 17 | — | 0050-number-format.js |
| decSign | 1159 | 1 | — | 0050-number-format.js |
| digitSpaces | 1171 | 27 | — | 0050-number-format.js |
| groupedRun | 1201 | 11 | — | 0050-number-format.js |
| barsProblem | 1215 | 5 | — | 0050-number-format.js |
| formatProblem | 1221 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1271 | 8 | — | 0060-pro.js |
| proOffered | 1279 | 1 | — | 0060-pro.js |
| hasPro | 1280 | 1 | — | 0060-pro.js |
| proGate | 1351 | 6 | — | 0060-pro.js |
| maxPrecision | 1357 | 1 | — | 0060-pro.js |
| try3dLeft | 1367 | 4 | — | 0060-pro.js |
| can3d | 1371 | 1 | — | 0060-pro.js |
| may3d | 1373 | 1 | — | 0060-pro.js |
| open3dOk | 1375 | 6 | — | 0060-pro.js |
| startTry3d | 1381 | 6 | — | 0060-pro.js |
| endTry3d | 1388 | 7 | — | 0060-pro.js |
| showTry3d | 1395 | 1 | — | 0060-pro.js |
| trycadLeft | 1400 | 1 | — | 0060-pro.js |
| trycadMark | 1404 | 1 | — | 0060-pro.js |
| trycadWasOn | 1405 | 1 | — | 0060-pro.js |
| cadOk | 1406 | 12 | — | 0060-pro.js |
| endTrycad | 1418 | 6 | — | 0060-pro.js |
| left3d | 1426 | 6 | — | 0060-pro.js |
| reviewApi | 1456 | 4 | — | 0060-pro.js |
| reviewRec | 1460 | 1 | — | 0060-pro.js |
| installTime | 1468 | 6 | — | 0060-pro.js |
| reviewWhy | 1475 | 22 | — | 0060-pro.js |
| reviewMoment | 1498 | 6 | — | 0060-pro.js |
| askReview | 1504 | 6 | — | 0060-pro.js |
| reviewNote | 1510 | 1 | — | 0060-pro.js |
| noteUse | 1516 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1521 | 9 | — | 0060-pro.js |
| reviewDone | 1531 | 7 | — | 0060-pro.js |
| decimalsOnly | 1545 | 1 | — | 0060-pro.js |
| withFraction | 1547 | 1 | — | 0060-pro.js |
| optsFor | 1548 | 4 | — | 0060-pro.js |
| addNotes | 1555 | 4 | — | 0060-pro.js |
| exactBeside | 1562 | 4 | — | 0060-pro.js |
| plainerForms | 1566 | 19 | — | 0060-pro.js |
| engineOpts | 1585 | 7 | — | 0060-pro.js |
| timeLimit | 1617 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1635 | 14 | — | 0070-history.js |
| histLineCheck | 1677 | 16 | — | 0070-history.js |
| validAnsNo | 1693 | 1 | — | 0070-history.js |
| histNoOf | 1711 | 1 | — | 0070-history.js |
| numberLines | 1714 | 6 | histNo | 0070-history.js |
| ansSkip | 1729 | 1 | — | 0070-history.js |
| setAnsNos | 1738 | 4 | ansNos | 0070-history.js |
| ansOf | 1744 | 13 | — | 0070-history.js |
| ansFollowHistory | 1759 | 9 | — | 0070-history.js |
| ansOfNow | 1769 | 7 | — | 0070-history.js |
| keepAsAns | 1778 | 15 | — | 0070-history.js |
| ansAgain | 1793 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1816 | 6 | — | 0070-history.js |
| ansNowAt | 1823 | 6 | — | 0070-history.js |
| toAsk | 1844 | 1 | — | 0070-history.js |
| askUses | 1845 | 16 | — | 0070-history.js |
| saveHistoryNow | 1862 | 1 | — | 0070-history.js |
| trimHistory | 1865 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1924 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1930 | 1 | — | 0080-elements-1.js |
| histUser | 1931 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1932 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1958 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1973 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1984 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2006 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2012 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2031 | 1 | — | 0080-elements-1.js |
| pinchApply | 2034 | 9 | — | 0080-elements-1.js |
| freezeLong | 2047 | 9 | — | 0080-elements-1.js |
| thawLong | 2056 | 1 | — | 0080-elements-1.js |
| bindPinch | 2057 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2167 | 1 | — | 0080-elements-1.js |
| makeKey | 2206 | 46 | — | 0080-elements-1.js |
| bindPress | 2255 | 25 | — | 0080-elements-1.js |
| openVarPop | 2283 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2295 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2301 | 1 | — | 0080-elements-1.js |
| symPage | 2305 | 23 | — | 0080-elements-1.js |
| symFields | 2329 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2346 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2392 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2415 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2416 | 12 | — | 0080-elements-1.js |
| foldKeys | 2435 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2451 | 35 | — | 0080-elements-1.js |
| setPage | 2486 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2499 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2512 | 9 | — | 0080-elements-1.js |
| progOn | 2532 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2533 | 4 | — | 0080-elements-1.js |
| progType | 2538 | 7 | — | 0080-elements-1.js |
| progInt | 2546 | 5 | — | 0080-elements-1.js |
| progParts | 2551 | 11 | — | 0080-elements-1.js |
| progBand | 2563 | 10 | progEl | 0080-elements-1.js |
| progSave | 2573 | 1 | — | 0080-elements-1.js |
| rpnClean | 2589 | 10 | — | 0080-elements-1.js |
| rpnItem | 2600 | 8 | — | 0080-elements-1.js |
| rpnLine | 2609 | 1 | — | 0080-elements-1.js |
| rpnFill | 2611 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2618 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2625 | 1 | — | 0080-elements-1.js |
| rpnSave | 2627 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2628 | 1 | — | 0080-elements-1.js |
| rpnKey | 2632 | 7 | — | 0080-elements-1.js |
| rpnArg | 2642 | 14 | — | 0080-elements-1.js |
| rpnWork | 2659 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2669 | 1 | — | 0080-elements-1.js |
| rpnTake | 2670 | 16 | — | 0080-elements-1.js |
| rpnOp | 2686 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2711 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2722 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2733 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2739 | 7 | — | 0080-elements-1.js |
| rpnShown | 2750 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2763 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2792 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2795 | 6 | — | 0080-elements-1.js |
| progRefresh | 2802 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2807 | 37 | — | 0080-elements-1.js |
| offerUndo | 2853 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2858 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2876 | 6 | — | 0080-elements-1.js |
| nfOpts | 2886 | 1 | — | 0080-elements-1.js |
| tgt | 2890 | 1 | — | 0080-elements-1.js |
| boxed | 2890 | 1 | — | 0080-elements-1.js |
| targetChanged | 2893 | 1 | — | 0080-elements-1.js |
| boxSelected | 2895 | 1 | — | 0080-elements-1.js |
| stepOver | 2897 | 1 | — | 0080-elements-1.js |
| insert | 2898 | 34 | — | 0080-elements-1.js |
| naturalKey | 2937 | 17 | — | 0080-elements-1.js |
| naturalMove | 2956 | 11 | — | 0080-elements-1.js |
| mlOn | 2975 | 1 | — | 0080-elements-1.js |
| mlSetup | 2986 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3017 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3019 | 1 | — | 0080-elements-1.js |
| mlFromField | 3023 | 22 | — | 0080-elements-1.js |
| mlPlain | 3045 | 5 | — | 0080-elements-1.js |
| mlChanged | 3052 | 9 | — | 0080-elements-1.js |
| mlText | 3061 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3062 | 2 | — | 0080-elements-1.js |
| mlWords | 3065 | 5 | — | 0080-elements-1.js |
| mlInsert | 3071 | 14 | — | 0080-elements-1.js |
| mlAction | 3086 | 8 | — | 0080-elements-1.js |
| action | 3094 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3184 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3303 | 14 | — | 0080-elements-1.js |
| autosize | 3317 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3339 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3346 | 15 | — | 0080-elements-1.js |
| revealX | 3361 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3384 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3419 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3420 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3456 | 1 | — | 0086-key-modes.js |
| kmParen | 3458 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3464 | 5 | — | 0086-key-modes.js |
| kmBuild | 3469 | 12 | — | 0086-key-modes.js |
| firstModes | 3482 | 5 | — | 0086-key-modes.js |
| kmTitle | 3487 | 1 | — | 0086-key-modes.js |
| kmChoose | 3488 | 5 | — | 0086-key-modes.js |
| kmSet | 3493 | 4 | — | 0086-key-modes.js |
| kmSync | 3498 | 23 | — | 0086-key-modes.js |
| kmLeave | 3522 | 1 | — | 0086-key-modes.js |
| focusExpr | 3523 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3537 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3556 | 9 | — | 0090-elements-2.js |
| givenExpr | 3572 | 23 | — | 0090-elements-2.js |
| normalizeField | 3595 | 7 | — | 0090-elements-2.js |
| noteField | 3612 | 9 | — | 0090-elements-2.js |
| stepField | 3621 | 13 | — | 0090-elements-2.js |
| syncTyping | 3636 | 1 | — | 0090-elements-2.js |
| exprChanged | 3637 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3658 | 1 | — | 0090-elements-2.js |
| asRead | 3659 | 1 | — | 0090-elements-2.js |
| treeProblem | 3661 | 23 | — | 0090-elements-2.js |
| isOpen | 3685 | 1 | — | 0090-elements-2.js |
| updateMathView | 3689 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3722 | 9 | — | 0090-elements-2.js |
| mathMarks | 3734 | 9 | — | 0090-elements-2.js |
| naturalSource | 3749 | 8 | — | 0090-elements-2.js |
| revealAt | 3757 | 10 | — | 0090-elements-2.js |
| revealIn | 3768 | 5 | — | 0090-elements-2.js |
| inputNotes | 3819 | 72 | — | 0090-elements-2.js |
| withNotes | 3893 | 10 | — | 0090-elements-2.js |
| previewFor | 3905 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3930 | 9 | — | 0090-elements-2.js |
| previewRefs | 3942 | 9 | — | 0090-elements-2.js |
| stopPreview | 3953 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3954 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3993 | 17 | — | 0090-elements-2.js |
| resultOf | 4012 | 1 | — | 0090-elements-2.js |
| shownText | 4013 | 6 | — | 0090-elements-2.js |
| displayResult | 4019 | 7 | — | 0090-elements-2.js |
| typedAgain | 4030 | 5 | — | 0090-elements-2.js |
| copyResultText | 4035 | 5 | — | 0090-elements-2.js |
| latexOf | 4043 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4077 | 20 | — | 0090-elements-2.js |
| ungroupText | 4099 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4105 | 4 | — | 0090-elements-2.js |
| resultText | 4109 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4120 | 40 | — | 0090-elements-2.js |
| supText | 4173 | 1 | — | 0090-elements-2.js |
| topApprox | 4175 | 13 | — | 0090-elements-2.js |
| answerWords | 4191 | 6 | — | 0090-elements-2.js |
| resultLines | 4198 | 7 | — | 0090-elements-2.js |
| hasUnits | 4206 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4212 | 7 | — | 0090-elements-2.js |
| numberNodes | 4222 | 41 | — | 0090-elements-2.js |
| plainInto | 4264 | 14 | — | 0090-elements-2.js |
| groupText | 4284 | 14 | — | 0090-elements-2.js |
| mathWords | 4302 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4366 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4397 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4434 | 7 | — | 0090-elements-2.js |
| showResult | 4441 | 20 | — | 0090-elements-2.js |
| showReply | 4461 | 1 | — | 0090-elements-2.js |
| fitLines | 4464 | 34 | — | 0090-elements-2.js |
| isMathWord | 4501 | 1 | — | 0090-elements-2.js |
| mathResult | 4504 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4715 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4716 | 6 | — | 0090-elements-2.js |
| argName | 4802 | 8 | — | 0090-elements-2.js |
| argNames | 4810 | 1 | — | 0090-elements-2.js |
| kindText | 4811 | 7 | — | 0090-elements-2.js |
| localMessage | 4820 | 16 | — | 0090-elements-2.js |
| sayable | 4844 | 1 | — | 0090-elements-2.js |
| POLE | 4845 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4846 | 1 | — | 0090-elements-2.js |
| typedCall | 4848 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4852 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4863 | 1 | — | 0100-giac-1.js |
| casKind | 4867 | 4 | — | 0100-giac-1.js |
| lateReply | 4871 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4873 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4886 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4887 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4897 | 7 | — | 0100-giac-1.js |
| casHint | 4905 | 13 | — | 0100-giac-1.js |
| casLoad | 4921 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4925 | 9 | — | 0100-giac-1.js |
| casFailText | 4936 | 1 | — | 0100-giac-1.js |
| casPlain | 4943 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4944 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4949 | 6 | — | 0100-giac-1.js |
| casChecks | 4958 | 1 | — | 0100-giac-1.js |
| casSame | 4959 | 1 | — | 0100-giac-1.js |
| casClose | 4959 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4960 | 1 | — | 0100-giac-1.js |
| casCheck | 4960 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4967 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4997 | 21 | — | 0100-giac-1.js |
| casAngled | 5023 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5029 | 16 | — | 0100-giac-1.js |
| casSigned | 5048 | 9 | — | 0100-giac-1.js |
| casTry | 5058 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5206 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5229 | 64 | — | 0100-giac-1.js |
| whyNone | 5294 | 6 | — | 0100-giac-1.js |
| topArgs | 5301 | 10 | — | 0100-giac-1.js |
| orderNote | 5313 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5316 | 1 | — | 0100-giac-1.js |
| engineForm | 5317 | 1 | — | 0100-giac-1.js |
| exactAgain | 5328 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5339 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5377 | 15 | — | 0100-giac-1.js |
| quantityName | 5392 | 1 | — | 0100-giac-1.js |
| dimText | 5394 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5406 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5416 | 11 | — | 0100-giac-1.js |
| targetOf | 5428 | 19 | — | 0100-giac-1.js |
| dimSum | 5448 | 1 | — | 0100-giac-1.js |
| powersOf | 5449 | 1 | — | 0100-giac-1.js |
| sourceOf | 5451 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5470 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5471 | 1 | — | 0100-giac-1.js |
| otherKind | 5472 | 1 | — | 0100-giac-1.js |
| nearKind | 5475 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5527 | 25 | — | 0100-giac-1.js |
| showPreview | 5560 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5572 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5573 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5574 | 39 | — | 0100-giac-1.js |
| inchHint | 5616 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5630 | 1 | — | 0100-giac-1.js |
| symbolNote | 5633 | 21 | — | 0100-giac-1.js |
| inNote | 5655 | 4 | — | 0100-giac-1.js |
| inchNote | 5659 | 10 | — | 0100-giac-1.js |
| cutMessage | 5670 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5692 | 1 | — | 0100-giac-1.js |
| fieldStep | 5693 | 1 | — | 0100-giac-1.js |
| later | 5694 | 1 | — | 0100-giac-1.js |
| waits | 5695 | 1 | — | 0100-giac-1.js |
| commit | 5716 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5735 | 5 | — | 0100-giac-1.js |
| unanswered | 5742 | 7 | — | 0100-giac-1.js |
| exactCame | 5752 | 3 | — | 0100-giac-1.js |
| commitWork | 5755 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6040 | 1 | — | 0100-giac-1.js |
| keptStale | 6041 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6045 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6049 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6059 | 12 | — | 0100-giac-1.js |
| keepLine | 6071 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6112 | 20 | — | 0100-giac-1.js |
| releaseKept | 6134 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6166 | 1 | — | 0100-giac-1.js |
| keptCut | 6173 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6224 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6249 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6282 | 16 | — | 0100-giac-1.js |
| definitionKept | 6300 | 23 | — | 0100-giac-1.js |
| definitionMade | 6323 | 11 | — | 0100-giac-1.js |
| setInput | 6334 | 12 | — | 0100-giac-1.js |
| hasAns | 6352 | 1 | — | 0110-giac-2.js |
| ansResolved | 6353 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6374 | 7 | — | 0110-giac-2.js |
| announce | 6406 | 7 | — | 0110-giac-2.js |
| formBoxes | 6439 | 1 | — | 0110-giac-2.js |
| cfRow | 6441 | 1 | — | 0110-giac-2.js |
| cfCol | 6442 | 1 | — | 0110-giac-2.js |
| cfOp | 6443 | 1 | — | 0110-giac-2.js |
| cfBig | 6444 | 1 | — | 0110-giac-2.js |
| cfT | 6445 | 1 | — | 0110-giac-2.js |
| cfLbl | 6446 | 1 | — | 0110-giac-2.js |
| textWidth | 6546 | 1 | — | 0110-giac-2.js |
| cfTeX | 6548 | 1 | — | 0110-giac-2.js |
| renderTeX | 6549 | 4 | — | 0110-giac-2.js |
| scanBox | 6557 | 11 | — | 0110-giac-2.js |
| boxText | 6569 | 5 | — | 0110-giac-2.js |
| asUnknown | 6577 | 5 | — | 0110-giac-2.js |
| formUnknown | 6585 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6587 | 9 | — | 0110-giac-2.js |
| formVar | 6597 | 5 | — | 0110-giac-2.js |
| formValue | 6602 | 10 | — | 0110-giac-2.js |
| eqNames | 6613 | 4 | — | 0110-giac-2.js |
| countEq | 6617 | 1 | — | 0110-giac-2.js |
| formProblems | 6619 | 36 | — | 0110-giac-2.js |
| formMissing | 6656 | 9 | — | 0110-giac-2.js |
| openForm | 6666 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6789 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6851 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6875 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6925 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6929 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6964 | 7 | — | 0110-giac-2.js |
| showCellPos | 6971 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6976 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7005 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7015 | 1 | — | 0110-giac-2.js |
| buildEquations | 7016 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7050 | 2 | — | 0110-giac-2.js |
| removeEquation | 7052 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7063 | 6 | — | 0110-giac-2.js |
| eqSide | 7070 | 5 | — | 0110-giac-2.js |
| solveExpr | 7075 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7089 | 4 | — | 0110-giac-2.js |
| closeForm | 7093 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7105 | 4 | — | 0110-giac-2.js |
| focusBox | 7112 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7121 | 11 | — | 0110-giac-2.js |
| formEnter | 7135 | 17 | — | 0110-giac-2.js |
| formChanged | 7152 | 68 | — | 0110-giac-2.js |
| revealResult | 7224 | 14 | — | 0110-giac-2.js |
| formInsert | 7239 | 17 | — | 0110-giac-2.js |
| formCalculate | 7256 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7289 | 8 | — | 0110-giac-2.js |
| formRestore | 7297 | 8 | — | 0110-giac-2.js |
| formRemember | 7306 | 19 | — | 0110-giac-2.js |
| keepDraft | 7328 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7333 | 5 | — | 0110-giac-2.js |
| formStep | 7339 | 14 | — | 0110-giac-2.js |
| formClear | 7353 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7364 | 23 | — | 0110-giac-2.js |
| matrixCells | 7388 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7398 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7411 | 8 | — | 0110-giac-2.js |
| tableIn | 7428 | 18 | — | 0110-giac-2.js |
| splitRow | 7446 | 1 | — | 0110-giac-2.js |
| pasteValue | 7462 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7470 | 10 | — | 0110-giac-2.js |
| pastedValues | 7481 | 7 | — | 0110-giac-2.js |
| pastedCells | 7489 | 8 | — | 0110-giac-2.js |
| pasteText | 7499 | 6 | — | 0110-giac-2.js |
| clipApi | 7508 | 1 | — | 0110-giac-2.js |
| clipShow | 7511 | 4 | — | 0110-giac-2.js |
| clipLook | 7515 | 8 | — | 0110-giac-2.js |
| clipPaste | 7523 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7536 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7605 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7614 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7643 | 27 | — | 0110-giac-2.js |
| parseBlock | 7671 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7685 | 21 | — | 0110-giac-2.js |
| formPaste | 7706 | 28 | — | 0110-giac-2.js |
| splitTop | 7736 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7747 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7790 | 9 | — | 0110-giac-2.js |
| hasX | 7805 | 1 | — | 0110-giac-2.js |
| r6 | 7806 | 1 | — | 0110-giac-2.js |
| eqVars | 7807 | 4 | — | 0110-giac-2.js |
| formGraphable | 7811 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7831 | 12 | — | 0110-giac-2.js |
| around | 7843 | 1 | — | 0110-giac-2.js |
| pairText | 7845 | 1 | — | 0110-giac-2.js |
| formGraph | 7846 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7930 | 11 | — | 0120-giac-3.js |
| plotSystem | 7942 | 15 | — | 0120-giac-3.js |
| matrixRows | 7968 | 15 | — | 0120-giac-3.js |
| graphRoute | 7983 | 39 | — | 0120-giac-3.js |
| graphOf | 8022 | 23 | — | 0120-giac-3.js |
| graphLabel | 8046 | 2 | — | 0120-giac-3.js |
| plottable | 8053 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8062 | 1 | — | 0120-giac-3.js |
| beforeClose | 8064 | 4 | — | 0120-giac-3.js |
| selectBox | 8070 | 17 | — | 0120-giac-3.js |
| firstPart | 8089 | 1 | — | 0120-giac-3.js |
| referenceParts | 8103 | 1 | — | 0120-giac-3.js |
| referenceText | 8104 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8105 | 1 | — | 0120-giac-3.js |
| lineRefs | 8107 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8108 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8135 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8157 | 1 | — | 0120-giac-3.js |
| asValue | 8160 | 1 | — | 0120-giac-3.js |
| refsPut | 8162 | 23 | — | 0120-giac-3.js |
| putAns | 8191 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8202 | 1 | — | 0120-giac-3.js |
| isOwnName | 8213 | 1 | — | 0120-giac-3.js |
| ansApart | 8214 | 1 | — | 0120-giac-3.js |
| ansFixed | 8215 | 12 | — | 0120-giac-3.js |
| ansNot | 8227 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8241 | 1 | — | 0120-giac-3.js |
| hasConstant | 8274 | 4 | — | 0120-giac-3.js |
| rowValue | 8279 | 9 | — | 0120-giac-3.js |
| insertText | 8292 | 1 | — | 0120-giac-3.js |
| wrapValue | 8293 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8296 | 7 | — | 0120-giac-3.js |
| roundHowText | 8304 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8310 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8316 | 1 | — | 0120-giac-3.js |
| sureZeros | 8321 | 5 | — | 0120-giac-3.js |
| farFrom | 8327 | 8 | — | 0120-giac-3.js |
| halfUlp | 8336 | 1 | — | 0120-giac-3.js |
| keptValue | 8344 | 10 | — | 0120-giac-3.js |
| applyUnc | 8356 | 1 | — | 0120-giac-3.js |
| settlePM | 8361 | 1 | — | 0120-giac-3.js |
| settleUnc | 8366 | 23 | — | 0120-giac-3.js |
| pmRight | 8406 | 1 | — | 0120-giac-3.js |
| lossKind | 8407 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8422 | 1 | — | 0120-giac-3.js |
| lossFound | 8426 | 18 | — | 0120-giac-3.js |
| settleLoss | 8446 | 35 | — | 0120-giac-3.js |
| lossPreview | 8483 | 6 | — | 0120-giac-3.js |
| decParts | 8491 | 1 | — | 0120-giac-3.js |
| sigDigits | 8493 | 1 | — | 0120-giac-3.js |
| roundSig | 8495 | 1 | — | 0120-giac-3.js |
| decAgree | 8497 | 1 | — | 0120-giac-3.js |
| curPrecision | 8499 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8503 | 1 | — | 0120-giac-3.js |
| ansBack | 8519 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8537 | 1 | — | 0120-giac-3.js |
| bigGet | 8543 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8546 | 1 | — | 0120-giac-3.js |
| bigTried | 8547 | 1 | — | 0120-giac-3.js |
| hpGet | 8548 | 1 | — | 0120-giac-3.js |
| selUnc | 8552 | 5 | — | 0120-giac-3.js |
| lineUsable | 8558 | 1 | — | 0120-giac-3.js |
| refApprox | 8560 | 7 | — | 0120-giac-3.js |
| refineRefs | 8571 | 36 | — | 0120-giac-3.js |
| askExact | 8617 | 8 | — | 0120-giac-3.js |
| askValue | 8625 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8641 | 23 | — | 0120-giac-3.js |
| knowSure | 8666 | 26 | — | 0120-giac-3.js |
| sureRefs | 8693 | 6 | — | 0120-giac-3.js |
| lineAgain | 8704 | 1 | — | 0120-giac-3.js |
| ungrouped | 8705 | 1 | — | 0120-giac-3.js |
| bigExact | 8706 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8747 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8759 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8765 | 4 | — | 0120-giac-3.js |
| insertResult | 8770 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8809 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8818 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8820 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8826 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8827 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8835 | 1 | — | 0120-giac-3.js |
| renderHistory | 8843 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8882 | 4 | — | 0120-giac-3.js |
| drawOlder | 8886 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8901 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8905 | 12 | — | 0120-giac-3.js |
| historyItem | 8918 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8981 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9007 | 16 | — | 0120-giac-3.js |
| oneItems | 9030 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9031 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9032 | 11 | — | 0120-giac-3.js |
| oneLines | 9043 | 14 | — | 0120-giac-3.js |
| edgeFade | 9059 | 6 | — | 0120-giac-3.js |
| fadeSel | 9069 | 1 | — | 0120-giac-3.js |
| fadesIn | 9070 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9083 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9095 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9126 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9178 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9179 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9187 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9222 | 1 | — | 0120-giac-3.js |
| historyMenu | 9223 | 93 | — | 0120-giac-3.js |
| functionOfX | 9319 | 8 | — | 0120-giac-3.js |
| outerParens | 9328 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9347 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9406 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9416 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9426 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9439 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9444 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9456 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9458 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9471 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9474 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9494 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9500 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9501 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9508 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9538 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9539 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9543 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9561 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9679 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9727 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9918 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9980 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10015 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10036 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11150 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11164 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11174 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11191 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11196 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11208 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11218 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11280 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11320 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11453 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11495 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11502 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11503 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11515 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11516 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11517 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11518 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11524 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11550 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11564 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11571 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11587 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11656 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11698 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11707 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11716 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11725 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11735 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11751 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11759 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11765 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11781 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11786 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11798 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11799 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11801 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11804 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11810 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11823 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11824 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11826 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11833 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11854 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11865 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11870 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11891 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11901 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11911 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11918 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11926 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11927 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11976 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11980 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11990 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12039 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12057 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12058 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12059 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12060 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12063 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12068 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12075 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12078 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12091 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12093 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12104 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12112 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12140 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12142 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12156 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12172 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12206 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12220 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12227 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12228 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12240 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12245 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12407 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12417 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12435 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12444 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12465 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12471 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12492 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12498 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12508 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12523 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12555 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12560 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12599 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12629 | 4 | — | 0150-a-line-of-the.js |
| layers | 12633 | 17 | — | 0150-a-line-of-the.js |
| panel | 12652 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12697 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12772 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12780 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12797 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12848 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12878 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12905 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12910 | 14 | — | 0160-examples.js |
| runStarter | 12924 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12934 | 1 | — | 0160-examples.js |
| useExample | 13076 | 4 | — | 0160-examples.js |
| openExamples | 13080 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13116 | 8 | — | 0170-catalogs.js |
| readCatalog | 13131 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13186 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13194 | 7 | — | 0170-catalogs.js |
| catName | 13242 | 1 | — | 0170-catalogs.js |
| openCatalog | 13404 | 68 | — | 0170-catalogs.js |
| localName | 13477 | 8 | — | 0170-catalogs.js |
| catalogRow | 13485 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13525 | 6 | — | 0170-catalogs.js |
| argSep | 13533 | 1 | — | 0170-catalogs.js |
| syntaxText | 13534 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13545 | 4 | — | 0170-catalogs.js |
| useItem | 13549 | 5 | — | 0170-catalogs.js |
| unitText | 13592 | 5 | — | 0170-catalogs.js |
| loadSugData | 13597 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13604 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13632 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13648 | 15 | — | 0170-catalogs.js |
| unitsIn | 13665 | 14 | — | 0170-catalogs.js |
| unitNote | 13679 | 1 | — | 0170-catalogs.js |
| conversionChips | 13717 | 13 | — | 0170-catalogs.js |
| nameChips | 13732 | 40 | — | 0170-catalogs.js |
| unitCategory | 13773 | 4 | — | 0170-catalogs.js |
| showSuggest | 13777 | 11 | — | 0170-catalogs.js |
| applySuggest | 13789 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13816 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13858 | 62 | — | 0170-catalogs.js |
| argContext | 13926 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13944 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13981 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14013 | 1 | — | 0180-plot.js |
| topParts | 14015 | 12 | — | 0180-plot.js |
| topEquals | 14028 | 9 | — | 0180-plot.js |
| polarText | 14038 | 1 | — | 0180-plot.js |
| lineItems | 14040 | 28 | — | 0180-plot.js |
| equal2dKey | 14072 | 1 | — | 0180-plot.js |
| equal2dFor | 14073 | 9 | — | 0180-plot.js |
| plotItems | 14082 | 7 | — | 0180-plot.js |
| itemDefines | 14092 | 1 | — | 0180-plot.js |
| boxKind | 14107 | 1 | — | 0180-plot.js |
| tRange | 14109 | 1 | — | 0180-plot.js |
| sampleCurve | 14111 | 28 | — | 0180-plot.js |
| marchCells | 14141 | 48 | — | 0180-plot.js |
| gridAxis | 14189 | 1 | — | 0180-plot.js |
| computeImplicit | 14191 | 50 | — | 0180-plot.js |
| implicitWindow | 14242 | 8 | — | 0180-plot.js |
| shownExpr | 14253 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14265 | 1 | — | 0190-sliders.js |
| fkLetters | 14268 | 4 | — | 0190-sliders.js |
| sliderLetters | 14272 | 10 | — | 0190-sliders.js |
| withSliders | 14283 | 4 | — | 0190-sliders.js |
| sliderOf | 14290 | 9 | — | 0190-sliders.js |
| sliderSet | 14299 | 5 | — | 0190-sliders.js |
| sliderValues | 14304 | 5 | — | 0190-sliders.js |
| sliderShown | 14309 | 1 | — | 0190-sliders.js |
| sliderBox | 14312 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14440 | 22 | — | 0190-sliders.js |
| sliderGif | 14464 | 39 | — | 0190-sliders.js |
| frameWithBand | 14504 | 12 | — | 0190-sliders.js |
| closedCurve | 14518 | 6 | — | 0190-sliders.js |
| selfCrossings | 14530 | 35 | — | 0190-sliders.js |
| crossesItself | 14565 | 40 | — | 0190-sliders.js |
| polarCover | 14614 | 42 | — | 0190-sliders.js |
| overlapShare | 14656 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14696 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14727 | 1 | — | 0190-sliders.js |
| curveValue | 14728 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14749 | 23 | — | 0190-sliders.js |
| computeCurves | 14772 | 12 | — | 0190-sliders.js |
| curvesBox | 14785 | 8 | — | 0190-sliders.js |
| drawCurves | 14793 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14813 | 10 | — | 0190-sliders.js |
| openPlot | 14823 | 213 | — | 0190-sliders.js |
| openPlotWith | 15044 | 30 | — | 0190-sliders.js |
| askEngine | 15079 | 4 | — | 0190-sliders.js |
| askNumber | 15088 | 4 | — | 0190-sliders.js |
| askText | 15094 | 1 | — | 0190-sliders.js |
| withoutC | 15098 | 8 | — | 0190-sliders.js |
| applyPending | 15107 | 45 | — | 0190-sliders.js |
| compute | 15152 | 98 | — | 0190-sliders.js |
| autoView | 15250 | 50 | — | 0190-sliders.js |
| ctlRoom | 15301 | 4 | — | 0190-sliders.js |
| withoutRoom | 15306 | 5 | — | 0190-sliders.js |
| gifRoom | 15312 | 5 | — | 0190-sliders.js |
| niceStep | 15317 | 6 | — | 0190-sliders.js |
| fmt | 15324 | 7 | — | 0190-sliders.js |
| gridValues | 15333 | 8 | — | 0190-sliders.js |
| viewOk | 15342 | 4 | — | 0190-sliders.js |
| draw | 15346 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15457 | 27 | — | 0190-sliders.js |
| shortValue | 15486 | 10 | — | 0190-sliders.js |
| zoom | 15496 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15527 | 134 | — | 0190-sliders.js |
| showPoint | 15661 | 22 | — | 0190-sliders.js |
| setItems | 15684 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15716 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15764 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15765 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15770 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15786 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15790 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15791 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15806 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15835 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15849 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15874 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15936 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15944 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15948 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15960 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15974 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15980 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15989 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16015 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16033 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16057 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16069 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16078 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16081 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16083 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16091 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16111 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16134 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16142 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16144 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16158 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16186 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16192 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16207 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16215 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16217 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16237 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16260 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16266 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16273 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16295 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16326 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16332 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16342 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16374 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16394 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16396 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16406 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16424 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16432 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16439 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16456 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16468 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16481 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16483 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16488 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16494 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16495 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16497 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16498 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16505 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16515 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16523 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16575 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16596 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16601 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16609 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16624 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16656 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16725 | 65 | — | 0230-area.js |
| syncAreaBox | 16791 | 8 | — | 0230-area.js |
| setAreaOpen | 16801 | 11 | — | 0230-area.js |
| revToggled | 16814 | 11 | — | 0230-area.js |
| revFailed | 16833 | 6 | — | 0230-area.js |
| revLit | 16839 | 1 | — | 0230-area.js |
| revTo3d | 16840 | 25 | — | 0230-area.js |
| revHint | 16867 | 13 | — | 0230-area.js |
| revReady | 16882 | 7 | — | 0230-area.js |
| buildShapes | 16893 | 27 | — | 0230-area.js |
| buildShapes2d | 16920 | 1 | — | 0230-area.js |
| drawShape2d | 16923 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16935 | 23 | — | 0230-area.js |
| areaG | 16958 | 1 | — | 0230-area.js |
| areaTyped | 16962 | 1 | — | 0230-area.js |
| areaPairChanged | 16963 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17035 | 16 | — | 0230-area.js |
| findCrossings | 17055 | 44 | — | 0230-area.js |
| crossingsOver | 17102 | 12 | — | 0230-area.js |
| short | 17115 | 1 | — | 0230-area.js |
| splitRoots | 17117 | 8 | — | 0230-area.js |
| computeArea | 17128 | 12 | — | 0230-area.js |
| areaNotDrawn | 17141 | 10 | — | 0230-area.js |
| areaKey | 17152 | 4 | — | 0230-area.js |
| showAreaMode | 17156 | 7 | — | 0230-area.js |
| setAreaMode | 17163 | 11 | — | 0230-area.js |
| revealArea | 17175 | 9 | — | 0230-area.js |
| computeAreaOnly | 17185 | 95 | — | 0230-area.js |
| seriesY | 17282 | 11 | — | 0230-area.js |
| drawArea | 17293 | 88 | — | 0230-area.js |
| fmtK | 17382 | 5 | — | 0230-area.js |
| revState | 17388 | 4 | — | 0230-area.js |
| revUndoable | 17392 | 12 | — | 0230-area.js |
| revRestore | 17404 | 7 | — | 0230-area.js |
| revOpen | 17412 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17431 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17432 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17434 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17439 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17451 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17454 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17467 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17482 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17531 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17538 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17545 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17556 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17579 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17600 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17614 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17624 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17628 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17683 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17685 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17831 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17858 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17949 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18095 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18127 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18140 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18156 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18157 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18159 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18171 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18184 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18191 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18195 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18206 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18412 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18429 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18595 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18613 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18616 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18640 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18660 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18667 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18692 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18705 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18771 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18884 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18919 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18932 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18962 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18984 | 1 | — | 0260-volume.js |
| shapeTo3d | 18986 | 7 | — | 0260-volume.js |
| buildVolume3d | 18993 | 146 | — | 0260-volume.js |
| volumeAuto | 19141 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19153 | 7 | — | 0260-volume.js |
| drawSphere | 19162 | 26 | — | 0260-volume.js |
| clearVolume | 19189 | 8 | — | 0260-volume.js |
| setVolumeShade | 19199 | 15 | — | 0260-volume.js |
| solidNow | 19222 | 7 | — | 0260-volume.js |
| showSolidValues | 19229 | 17 | — | 0260-volume.js |
| solidRefresh | 19247 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19252 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19259 | 30 | — | 0260-volume.js |
| volumeSetup | 19290 | 10 | — | 0260-volume.js |
| realRegion | 19310 | 10 | — | 0260-volume.js |
| findRealRegion | 19320 | 58 | — | 0260-volume.js |
| signChanges | 19379 | 9 | — | 0260-volume.js |
| polar | 19388 | 1 | — | 0260-volume.js |
| regionExpr | 19391 | 6 | — | 0260-volume.js |
| regionNumeric | 19399 | 10 | — | 0260-volume.js |
| regionDigits | 19410 | 1 | — | 0260-volume.js |
| regionExact | 19416 | 1 | — | 0260-volume.js |
| regionIntegral | 19419 | 8 | — | 0260-volume.js |
| aboutValue | 19428 | 1 | — | 0260-volume.js |
| computeVolume | 19431 | 32 | — | 0260-volume.js |
| encOffer | 19466 | 9 | — | 0260-volume.js |
| computeSurface | 19477 | 71 | — | 0260-volume.js |
| encD | 19571 | 1 | — | 0260-volume.js |
| encGrid | 19573 | 5 | — | 0260-volume.js |
| encParts | 19579 | 22 | — | 0260-volume.js |
| encEdge | 19603 | 14 | — | 0260-volume.js |
| nearSimples | 19618 | 12 | — | 0260-volume.js |
| nearSimple | 19630 | 1 | — | 0260-volume.js |
| shiftSq | 19632 | 1 | — | 0260-volume.js |
| encValues | 19634 | 1 | — | 0260-volume.js |
| encRound | 19636 | 39 | — | 0260-volume.js |
| encRect | 19677 | 33 | — | 0260-volume.js |
| encSum | 19712 | 28 | — | 0260-volume.js |
| encNumeric | 19742 | 6 | — | 0260-volume.js |
| encText | 19749 | 12 | — | 0260-volume.js |
| encExpr | 19763 | 13 | — | 0260-volume.js |
| encIntegral | 19778 | 20 | — | 0260-volume.js |
| encRegion | 19801 | 34 | — | 0260-volume.js |
| computeEnclosed | 19836 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19926 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19927 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19940 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19952 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19973 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19975 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20075 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20148 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20165 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20165 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20167 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20175 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20190 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20198 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20204 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20239 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20249 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20261 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20345 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20351 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20360 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20439 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20441 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20450 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20475 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20506 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20572 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20592 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20605 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20616 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20617 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20623 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20685 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20686 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20723 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20738 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20744 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20768 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20777 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20812 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20819 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20822 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20829 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20847 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20854 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20882 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20888 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20889 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21079 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21092 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21142 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21150 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21166 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21200 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21218 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21219 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21226 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21232 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21244 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21249 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21264 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21283 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21304 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21354 | 10 | — | 0290-3d-plot-1.js |
| labText | 21365 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21368 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21369 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21380 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21395 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21400 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21419 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21434 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21463 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21465 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21467 | 1 | — | 0290-3d-plot-1.js |
| digits | 21469 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21479 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21483 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21490 | 29 | — | 0290-3d-plot-1.js |
| digText | 21520 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21529 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21531 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21533 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21537 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21549 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21629 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21638 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21654 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21661 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21834 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21861 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21890 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21911 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21923 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21936 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21949 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22007 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22010 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22039 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22117 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22148 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22189 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22234 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22241 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22247 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22256 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22261 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22267 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22268 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22269 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22273 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22274 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22275 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22283 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22335 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22359 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22416 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22446 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22479 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22503 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22510 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22569 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22576 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22787 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22806 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22849 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22852 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22853 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22855 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22859 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22865 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22980 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23029 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23049 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23184 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23197 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23254 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23375 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23540 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23583 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23784 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23805 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23807 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23818 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23837 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23868 | 1 | — | 0310-3d-plot-3.js |
| pp | 23870 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23873 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23880 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23890 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23897 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23935 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23975 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23983 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23990 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24020 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24022 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24029 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24046 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24060 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24135 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24250 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24320 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24349 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24402 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24427 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24486 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24498 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24750 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24754 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25541 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25554 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25575 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25606 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25826 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25829 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25838 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25841 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25844 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25845 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25851 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25862 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25863 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25876 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25909 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25923 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25943 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25966 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25990 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26010 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26027 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26032 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26038 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26052 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26053 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26070 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26096 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26110 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26134 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26147 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26174 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26717 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26723 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26727 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26728 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26729 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26735 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26754 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26812 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26816 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26822 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26830 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26843 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27048 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27105 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27108 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27111 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27112 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27113 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27139 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27146 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27158 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27167 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27187 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27210 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27216 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27220 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27239 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27277 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27321 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27355 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27357 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27358 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27364 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27366 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27378 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27391 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27403 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27414 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27433 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27446 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27468 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27475 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27487 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27492 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27537 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27565 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27580 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27628 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27876 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27901 | 14 | — | 0380-user-definitions.js |
| noteNames | 27916 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27935 | 8 | — | 0380-user-definitions.js |
| noArgument | 27944 | 1 | — | 0380-user-definitions.js |
| savedForm | 27946 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27951 | 30 | — | 0380-user-definitions.js |
| renameDef | 27985 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27996 | 5 | — | 0380-user-definitions.js |
| defsNow | 28034 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28040 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28056 | 1 | — | 0380-user-definitions.js |
| openDefs | 28057 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28212 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28220 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28239 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28267 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28277 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28278 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28287 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28298 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28308 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28352 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28373 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28385 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28398 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28411 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28412 | 28 | — | 0400-history-search-selection.js |
| selKey | 28445 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28446 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28470 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28495 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28503 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28532 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28540 | 12 | — | 0400-history-search-selection.js |
| selMore | 28552 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28625 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28630 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28642 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28643 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28659 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28668 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28698 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28712 | 7 | — | 0410-memory-keys.js |
| showMemory | 28719 | 10 | — | 0410-memory-keys.js |
| memOp | 28735 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28754 | 1 | — | 0410-memory-keys.js |
| memRecall | 28763 | 3 | — | 0410-memory-keys.js |
| memAdd | 28768 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28838 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28852 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28869 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28874 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28891 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28901 | 5 | — | 0420-what-is-new.js |
| CARDS | 28908 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28916 | 5 | — | 0420-what-is-new.js |
| closeNews | 28923 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28924 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28968 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28991 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28992 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28995 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29006 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29008 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29036 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29042 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29050 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29055 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29064 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29114 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29116 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29132 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29142 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29152 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29160 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29162 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29183 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29205 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29223 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29232 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29249 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29252 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29258 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29267 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29277 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29288 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29313 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29324 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29345 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29346 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29360 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29366 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29372 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29387 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29491 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29498 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29526 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29532 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29541 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29548 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29555 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29561 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29566 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29571 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29572 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29573 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29582 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29587 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29598 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29605 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29629 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29632 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29649 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29680 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29690 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29695 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29698 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29701 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29705 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29716 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29735 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29957 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29974 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29976 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29984 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29988 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29995 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30004 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30011 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30018 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30041 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30042 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30046 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30058 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30072 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30134 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30167 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30254 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30267 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30304 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30306 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30308 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30311 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30318 | 1 | — | 0440-everyday-calculations.js |
| grown | 30321 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30323 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30402 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30404 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30443 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30474 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30487 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30491 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30492 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30496 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30555 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30565 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30575 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30673 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30747 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30796 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30873 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30917 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30927 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30987 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30996 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31017 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31023 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31024 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31070 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31085 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31089 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31095 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31101 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31148 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31164 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31166 | 5 | — | 0460-statistics-1.js |
| statNum | 31172 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31187 | 5 | — | 0460-statistics-1.js |
| statVal | 31196 | 4 | — | 0460-statistics-1.js |
| statPlain | 31208 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31219 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31231 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31243 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31256 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31263 | 4 | — | 0460-statistics-1.js |
| statMedian | 31273 | 1 | — | 0460-statistics-1.js |
| statSum | 31277 | 5 | — | 0460-statistics-1.js |
| statOne | 31283 | 17 | — | 0460-statistics-1.js |
| allSame | 31303 | 1 | — | 0460-statistics-1.js |
| statLine | 31306 | 17 | — | 0460-statistics-1.js |
| statR2 | 31325 | 10 | — | 0460-statistics-1.js |
| statModels | 31336 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31453 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31467 | 1 | — | 0460-statistics-1.js |
| notePut | 31468 | 1 | — | 0460-statistics-1.js |
| noteSum | 31469 | 1 | — | 0460-statistics-1.js |
| cellPut | 31472 | 1 | — | 0460-statistics-1.js |
| cellSum | 31473 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31474 | 21 | — | 0460-statistics-1.js |
| slipKey | 31523 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31525 | 155 | — | 0460-statistics-1.js |
| importDecode | 31697 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31715 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31736 | 7 | — | 0460-statistics-1.js |
| importParse | 31744 | 33 | — | 0460-statistics-1.js |
| importFailText | 31777 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31791 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31806 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31882 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31906 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31912 | 2 | — | 0460-statistics-1.js |
| noteWord | 31916 | 1 | — | 0460-statistics-1.js |
| noteUses | 31918 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31932 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32622 | 9 | — | 0470-statistics-2.js |
| DISTS | 32632 | 7 | — | 0470-statistics-2.js |
| distCheck | 32641 | 7 | — | 0470-statistics-2.js |
| distPdf | 32649 | 14 | — | 0470-statistics-2.js |
| distMoments | 32684 | 7 | — | 0470-statistics-2.js |
| distRange | 32691 | 8 | — | 0470-statistics-2.js |
| distExpr | 32705 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32720 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32740 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32783 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32811 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32827 | 8 | — | 0470-statistics-2.js |
| tickNum | 32835 | 1 | — | 0470-statistics-2.js |
| binStep | 32839 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32850 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32852 | 1 | — | 0470-statistics-2.js |
| statsNow | 32858 | 1 | — | 0470-statistics-2.js |
| statsWith | 32865 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32877 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32900 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32914 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33668 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33674 | 5 | — | 0470-statistics-2.js |
| unitKind | 33689 | 1 | — | 0470-statistics-2.js |
| convUnits | 33692 | 1 | — | 0470-statistics-2.js |
| unitShort | 33694 | 1 | — | 0470-statistics-2.js |
| unitName | 33696 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33698 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33699 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33701 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33703 | 4 | — | 0470-statistics-2.js |
| plainText | 33713 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33715 | 6 | — | 0470-statistics-2.js |
| currencySign | 33722 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33729 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33731 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33734 | 1 | — | 0470-statistics-2.js |
| unitParts | 33736 | 12 | — | 0470-statistics-2.js |
| unitWords | 33749 | 1 | — | 0470-statistics-2.js |
| unitFind | 33751 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33773 | 33 | — | 0470-statistics-2.js |
| openConverter | 33808 | 5 | — | 0470-statistics-2.js |
| convertPane | 33820 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33827 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34291 | 1 | — | 0480-tools-1.js |
| toolMatches | 34292 | 6 | — | 0480-tools-1.js |
| toolTexts | 34303 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34316 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34325 | 4 | — | 0480-tools-1.js |
| toolMoment | 34334 | 1 | — | 0480-tools-1.js |
| toolCopy | 34335 | 1 | — | 0480-tools-1.js |
| toolKeep | 34336 | 1 | — | 0480-tools-1.js |
| toolMemo | 34338 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34339 | 1 | — | 0480-tools-1.js |
| itApi | 34340 | 8 | — | 0480-tools-1.js |
| loadCAD | 34349 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34355 | 4 | — | 0480-tools-1.js |
| cadApi | 34359 | 12 | — | 0480-tools-1.js |
| openCAD | 34371 | 4 | — | 0480-tools-1.js |
| pickCad | 34377 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34402 | 8 | — | 0480-tools-1.js |
| cadArrived | 34410 | 26 | — | 0480-tools-1.js |
| loadAR | 34437 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34440 | 4 | — | 0480-tools-1.js |
| arApi | 34446 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34453 | 3 | — | 0480-tools-1.js |
| loadTech | 34459 | 4 | — | 0480-tools-1.js |
| jsonOf | 34463 | 1 | — | 0480-tools-1.js |
| techApi | 34464 | 23 | — | 0480-tools-1.js |
| openTech | 34487 | 3 | — | 0480-tools-1.js |
| openToolLine | 34491 | 1 | — | 0480-tools-1.js |
| itKindOf | 34496 | 17 | — | 0480-tools-1.js |
| itWork | 34513 | 4 | — | 0480-tools-1.js |
| itPreview | 34518 | 8 | — | 0480-tools-1.js |
| itCommit | 34527 | 13 | — | 0480-tools-1.js |
| updateItBand | 34543 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34559 | 3 | — | 0480-tools-1.js |
| useTool | 34562 | 11 | — | 0480-tools-1.js |
| toolRow | 34573 | 5 | — | 0480-tools-1.js |
| openTools | 34578 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34644 | 2 | — | 0480-tools-1.js |
| PV | 34647 | 23 | — | 0480-tools-1.js |
| PHYS | 34672 | 146 | — | 0480-tools-1.js |
| typedSig | 34820 | 8 | — | 0480-tools-1.js |
| sigRound | 34832 | 17 | — | 0480-tools-1.js |
| unitShow | 34850 | 1 | — | 0480-tools-1.js |
| supNum | 34851 | 1 | — | 0480-tools-1.js |
| unitDim | 34854 | 8 | — | 0480-tools-1.js |
| closedExpr | 34865 | 1 | — | 0480-tools-1.js |
| physValue | 34866 | 16 | — | 0480-tools-1.js |
| physParse | 34883 | 6 | — | 0480-tools-1.js |
| physAsk | 34902 | 1 | — | 0480-tools-1.js |
| physGate | 34904 | 21 | — | 0480-tools-1.js |
| physSolve | 34925 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34977 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35174 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35175 | 1 | — | 0480-tools-1.js |
| prRng | 35178 | 5 | — | 0480-tools-1.js |
| prGcd | 35183 | 1 | — | 0480-tools-1.js |
| prQ | 35184 | 1 | — | 0480-tools-1.js |
| prQtext | 35185 | 1 | — | 0480-tools-1.js |
| prPoly | 35188 | 9 | — | 0480-tools-1.js |
| prMake | 35198 | 75 | — | 0480-tools-1.js |
| prSteps | 35274 | 1 | — | 0480-tools-1.js |
| prAsk | 35275 | 6 | — | 0480-tools-1.js |
| prAnswer | 35282 | 8 | — | 0480-tools-1.js |
| prParts | 35291 | 7 | — | 0480-tools-1.js |
| prJudge | 35299 | 23 | — | 0480-tools-1.js |
| prHint | 35323 | 11 | — | 0480-tools-1.js |
| prRedo | 35334 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35335 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35336 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35340 | 2 | — | 0480-tools-1.js |
| prIsIT | 35342 | 1 | — | 0480-tools-1.js |
| prSub | 35343 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35344 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35345 | 76 | — | 0480-tools-1.js |
| prAskIT | 35421 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35447 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35459 | 18 | — | 0480-tools-1.js |
| prHintIT | 35478 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35506 | 32 | — | 0480-tools-1.js |
| itGoName | 35654 | 6 | — | 0490-tools-2.js |
| itGo | 35660 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35665 | 23 | — | 0490-tools-2.js |
| openITIndex | 35688 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35702 | 13 | — | 0490-tools-2.js |
| prPrint | 35715 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35725 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35835 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35919 | 1 | — | 0490-tools-2.js |
| cardOf | 35928 | 1 | — | 0490-tools-2.js |
| levelName | 35929 | 1 | — | 0490-tools-2.js |
| openLearn | 35930 | 30 | — | 0490-tools-2.js |
| cardGraph | 35961 | 37 | — | 0490-tools-2.js |
| cardExample | 36002 | 18 | — | 0490-tools-2.js |
| cardSection | 36020 | 1 | — | 0490-tools-2.js |
| symLearned | 36037 | 1 | — | 0490-tools-2.js |
| symDictInto | 36038 | 25 | — | 0490-tools-2.js |
| symExample | 36067 | 7 | — | 0490-tools-2.js |
| symSlider | 36075 | 28 | — | 0490-tools-2.js |
| openSymCard | 36104 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36131 | 33 | — | 0490-tools-2.js |
| openCard | 36165 | 34 | — | 0490-tools-2.js |
| autoArgs | 36200 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36201 | 27 | — | 0490-tools-2.js |
| keyWhere | 36232 | 8 | — | 0490-tools-2.js |
| howShown | 36240 | 1 | — | 0490-tools-2.js |
| howGo | 36241 | 1 | — | 0490-tools-2.js |
| howRow | 36242 | 9 | — | 0490-tools-2.js |
| cardForLine | 36252 | 24 | — | 0490-tools-2.js |
| cardKeys | 36277 | 1 | — | 0490-tools-2.js |
| cardHow | 36282 | 7 | — | 0490-tools-2.js |
| lsE | 36290 | 1 | — | 0490-tools-2.js |
| lsS | 36291 | 1 | — | 0490-tools-2.js |
| ownText | 36293 | 1 | — | 0490-tools-2.js |
| lessonFill | 36304 | 10 | — | 0490-tools-2.js |
| prHow | 36316 | 1 | — | 0490-tools-2.js |
| unitSheet | 36319 | 10 | — | 0490-tools-2.js |
| newestLine | 36332 | 1 | — | 0490-tools-2.js |
| openToolId | 36333 | 1 | — | 0490-tools-2.js |
| open3dTry | 36334 | 7 | — | 0490-tools-2.js |
| needLine | 36341 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36342 | 36 | — | 0490-tools-2.js |
| openAppCard | 36378 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36397 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36402 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36410 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36422 | 8 | — | 0500-lists.js |
| openLists | 36430 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36454 | 2 | — | 0510-result-actions.js |
| copyActs | 36456 | 1 | — | 0510-result-actions.js |
| valueSheet | 36457 | 6 | — | 0510-result-actions.js |
| resultSheet | 36471 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36484 | 7 | — | 0510-result-actions.js |
| keepResult | 36499 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36509 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36685 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36893 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36935 | 1 | — | 0520-settings.js |
| updateChips | 36936 | 12 | — | 0520-settings.js |
| fitBar | 36956 | 6 | — | 0520-settings.js |
| fitEntry | 36981 | 27 | — | 0520-settings.js |
| fieldInSight | 37010 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37020 | 10 | — | 0520-settings.js |
| precisionOther | 37031 | 6 | — | 0520-settings.js |
| cycle | 37037 | 7 | — | 0520-settings.js |
| quickNow | 37048 | 1 | — | 0520-settings.js |
| quickSheet | 37049 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37071 | 6 | — | 0520-settings.js |
| saveSettings | 37082 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37100 | 5 | — | 0530-about.js |
| shareApp | 37106 | 6 | — | 0530-about.js |
| sendFeedback | 37114 | 9 | — | 0530-about.js |
| openAbout | 37123 | 53 | — | 0530-about.js |
| loadLicenses | 37177 | 10 | — | 0530-about.js |
| openLicenses | 37187 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37216 | 1 | — | 0540-pro.js |
| proPrompt | 37222 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37259 | 5 | — | 0540-pro.js |
| openTerms | 37267 | 1 | — | 0540-pro.js |
| cautionLine | 37273 | 4 | — | 0540-pro.js |
| joinSentences | 37278 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37283 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37295 | 1 | — | 0540-pro.js |
| PRO_LINE | 37297 | 24 | — | 0540-pro.js |
| PRO_INFO | 37322 | 32 | — | 0540-pro.js |
| proFeatures | 37358 | 7 | — | 0540-pro.js |
| proIco | 37388 | 6 | — | 0540-pro.js |
| freeFeatures | 37395 | 6 | — | 0540-pro.js |
| openPro | 37401 | 7 | — | 0540-pro.js |
| proStrip | 37412 | 18 | — | 0540-pro.js |
| fillPro | 37430 | 78 | — | 0540-pro.js |
| buyPro | 37508 | 4 | — | 0540-pro.js |
| restorePro | 37512 | 5 | — | 0540-pro.js |
| proChanged | 37518 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37534 | 30 | — | 0550-export.js |
| plainNumber | 37569 | 4 | — | 0550-export.js |
| clearHistImport | 37581 | 4 | histImport | 0550-export.js |
| importHistory | 37585 | 6 | histImport | 0550-export.js |
| csvContext | 37606 | 6 | — | 0550-export.js |
| readContext | 37612 | 13 | — | 0550-export.js |
| mapSnapshot | 37625 | 1 | — | 0550-export.js |
| fitFormOk | 37630 | 1 | — | 0550-export.js |
| histArith | 37631 | 1 | — | 0550-export.js |
| histValueOk | 37632 | 1 | — | 0550-export.js |
| saysExact | 37635 | 1 | — | 0550-export.js |
| keptValueOk | 37636 | 1 | — | 0550-export.js |
| histDec | 37644 | 1 | — | 0550-export.js |
| histKindCell | 37652 | 1 | — | 0550-export.js |
| histValueCell | 37660 | 1 | — | 0550-export.js |
| histSolFits | 37663 | 9 | — | 0550-export.js |
| histValueFits | 37675 | 21 | — | 0550-export.js |
| histToolFromFile | 37700 | 15 | — | 0550-export.js |
| exprForm | 37719 | 1 | — | 0550-export.js |
| histKeyExpr | 37720 | 1 | — | 0550-export.js |
| histFromComma | 37722 | 7 | — | 0550-export.js |
| histFromFile | 37733 | 6 | — | 0550-export.js |
| histExprFromFile | 37742 | 4 | — | 0550-export.js |
| histMinute | 37748 | 1 | — | 0550-export.js |
| histFileSame | 37761 | 23 | — | 0550-export.js |
| histAnswerKey | 37787 | 6 | — | 0550-export.js |
| histSameLine | 37796 | 2 | — | 0550-export.js |
| renumberRead | 37802 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37817 | 6 | — | 0550-export.js |
| parseHistoryFile | 37824 | 98 | — | 0550-export.js |
| histCsvKey | 37947 | 1 | — | 0550-export.js |
| readHistoryFile | 37956 | 85 | histPinned | 0550-export.js |
| historyFileText | 38045 | 1 | — | 0550-export.js |
| exportHistory | 38048 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38072 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38077 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38085 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38095 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38101 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38110 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38128 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38158 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38181 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38193 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38204 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38242 | 7 | — | 0570-back-pause.js |
| resetKeys | 38253 | 5 | — | 0570-back-pause.js |
| resetSheet | 38258 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38283 | 12 | — | 0570-back-pause.js |
| undoReady | 38297 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38301 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38303 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38306 | 7 | — | 0570-back-pause.js |
| resetAll | 38313 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38343 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38352 | 23 | — | 0570-back-pause.js |
| defsOf | 38375 | 1 | — | 0570-back-pause.js |
| namesGone | 38377 | 10 | — | 0570-back-pause.js |
| putBackLater | 38390 | 7 | — | 0570-back-pause.js |
| lostSheet | 38399 | 10 | — | 0570-back-pause.js |
| resetUndo | 38409 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38470 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38479 | 4 | — | 0570-back-pause.js |
| plainObj | 38483 | 1 | — | 0570-back-pause.js |
| keptInner | 38485 | 1 | — | 0570-back-pause.js |
| nameOk | 38487 | 1 | — | 0570-back-pause.js |
| textOk | 38488 | 1 | — | 0570-back-pause.js |
| defVarOk | 38489 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38490 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38493 | 2 | — | 0570-back-pause.js |
| backupValue | 38496 | 57 | — | 0570-back-pause.js |
| backupCheck | 38556 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38605 | 4 | — | 0570-back-pause.js |
| utf8Size | 38630 | 10 | — | 0570-back-pause.js |
| megabytes | 38640 | 1 | — | 0570-back-pause.js |
| groupedInt | 38641 | 1 | — | 0570-back-pause.js |
| backupOver | 38643 | 35 | — | 0570-back-pause.js |
| backupData | 38679 | 24 | — | 0570-back-pause.js |
| backupExport | 38703 | 31 | — | 0570-back-pause.js |
| backupSaved | 38735 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38749 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38767 | 13 | — | 0570-back-pause.js |
| backupArrived | 38781 | 7 | — | 0570-back-pause.js |
| backupSheet | 38789 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38819 | 1 | — | 0570-back-pause.js |
| defineEach | 38821 | 13 | — | 0570-back-pause.js |
| backupApply | 38834 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38885 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38886 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38919 | 3 | — | 0580-boot.js |
| activeSkin | 38922 | 1 | — | 0580-boot.js |
| skinFace | 38924 | 6 | — | 0580-boot.js |
| openSettingAt | 38931 | 8 | — | 0580-boot.js |
| openThemes | 38940 | 5 | — | 0580-boot.js |
| closeSkinTip | 38950 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38951 | 21 | skinTip | 0580-boot.js |
| tellBars | 38975 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38985 | 7 | — | 0580-boot.js |
| addKeyHint | 38993 | 4 | — | 0580-boot.js |
| syncKeyHints | 38997 | 6 | — | 0580-boot.js |
| fitKeyHints | 39005 | 13 | — | 0580-boot.js |
| applyTheme | 39019 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39050 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39075 | 19 | — | 0580-boot.js |
| chooseLanguage | 39097 | 5 | — | 0580-boot.js |
| langAutoLabel | 39103 | 5 | — | 0580-boot.js |
| langAutoNote | 39108 | 1 | — | 0580-boot.js |
| setLanguage | 39109 | 25 | — | 0580-boot.js |
| laterScript | 39162 | 12 | — | 0580-boot.js |
| holdTaps | 39175 | 8 | — | 0580-boot.js |
| boot | 39183 | 33 | — | 0580-boot.js |
| startupMark | 39221 | 8 | — | 0580-boot.js |
| startTimes | 39230 | 6 | — | 0580-boot.js |
| startEngine | 39236 | 44 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39280 | 7 | — | 0580-boot.js |
